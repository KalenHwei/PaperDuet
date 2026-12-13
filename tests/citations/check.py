"""Compare PaperDuet RefMan exports against independently verified RIS titles."""

import argparse
import re
import sys
import unicodedata
from pathlib import Path


def read_ris(path):
    """Read the subset of RIS emitted by RefMan and used by the fixtures."""
    record = None
    count = 0
    for number, line in enumerate(path.read_text(encoding="utf-8-sig").splitlines(), 1):
        if not line.strip():
            continue
        match = re.fullmatch(r"([A-Z][A-Z0-9])\s+-\s*(.*)", line)
        if not match:
            if record is None or not line[0].isspace():
                raise ValueError(f"Invalid RIS at line {number}")
            record[tag] += " " + line.strip()
            continue
        tag, value = match.groups()
        if tag == "TY":
            if record is not None:
                raise ValueError(f"Missing ER before line {number}")
            record = {}
        if record is None:
            raise ValueError(f"Missing TY at line {number}")
        if tag == "ER":
            count += 1
            yield record
            record = None
        else:
            record[tag] = value.strip()
    if record is not None or not count:
        raise ValueError("Incomplete or empty RIS")


def title(record):
    text = record.get("T1") or record.get("TI", "")
    text = unicodedata.normalize("NFKC", text).casefold().strip().rstrip(".")
    # PDF line breaks can add spaces around CJK text and subtitle separators.
    text = " ".join(text.split())
    cjk = r"[\u3040-\u30ff\u3400-\u9fff—]"
    return re.sub(rf"(?<={cjk}) | (?={cjk})", "", text)


def doi(record):
    return re.sub(r"^(?:https?://(?:dx\.)?doi\.org/|doi:\s*)", "",
                  record.get("DO", "").casefold())


def year(record):
    return (record.get("Y1") or record.get("PY", ""))[:4]


def compare(expected, actual):
    """Require one full title per reference, regardless of export order."""
    pending = {}
    for index, ref in enumerate(expected, 1):
        key = title(ref)
        if not key or key in pending:
            raise ValueError(f"Missing or ambiguous title in reference #{index}")
        pending[key] = (index, ref)

    if not pending:
        raise ValueError("Empty reference set")

    problems = []
    known = set(pending)
    for index, row in enumerate(actual, 1):
        key = title(row)
        found = pending.pop(key, None)
        if not found:
            # A bad title can contain an author's email. Do not echo it.
            if not key:
                reason = "missing title"
            elif key in known:
                reason = "duplicate title"
            elif re.search(r"\S+@\S+\.\S+", key):
                reason = "unexpected title containing an email address"
            elif any(t.endswith(": " + key) for t in known):
                reason = "subtitle only"
            else:
                reason = "unexpected title"
            problems.append(f"Export #{index}: {reason}")
            continue
        ref_index, ref = found
        for label, field in (("DOI", doi), ("year", year)):
            if field(ref) and field(row) and field(ref) != field(row):
                problems.append(f"Reference #{ref_index}: conflicting {label}")
    for index, _ in pending.values():
        problems.append(f"Reference #{index}: no matching title")
    return problems


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("exports", nargs="+", type=Path, help="One or more .ris files")
    parser.add_argument("--reference", type=Path,
                        default=Path(__file__).with_name("expected.ris"))
    args = parser.parse_args()
    try:
        expected = list(read_ris(args.reference))
        actual = [row for path in args.exports for row in read_ris(path)]
        problems = compare(expected, actual)
    except (OSError, ValueError) as exc:
        parser.error(str(exc))
    if problems:
        print("\n".join(problems), file=sys.stderr)
        return 1
    print(f"Matched {len(expected)} titles. No conflicting DOI or year found.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
