import tempfile
import unittest
from pathlib import Path

from check import compare, read_ris


class CitationTests(unittest.TestCase):
    def test_fixture_reordered(self):
        rows = list(read_ris(Path(__file__).with_name("expected.ris")))
        self.assertEqual(len(rows), 5)
        self.assertEqual(compare(rows, reversed(rows)), [])

    def test_bom_multiline_and_aliases(self):
        with tempfile.TemporaryDirectory() as folder:
            path = Path(folder) / "export.ris"
            path.write_text("TY  - GEN\nTI  - 基于 WOS 数据库\n  的分析\n"
                            "PY  - 2023/09\nDO  - https://doi.org/10.1234/A\nER  - \n",
                            encoding="utf-8-sig")
            expected = [{"T1": "基于WoS数据库的分析", "Y1": "2023", "DO": "10.1234/a"}]
            self.assertEqual(compare(expected, read_ris(path)), [])
            path.write_text("TY  - GEN\nT1  - Partial\n", encoding="utf-8")
            with self.assertRaises(ValueError):
                list(read_ris(path))

    def test_cjk_spacing_does_not_hide_a_lost_subtitle(self):
        ref = [{"T1": "谁知道？——小组记忆"}]
        self.assertEqual(compare(ref, [{"TI": "谁知道？ —— 小组记忆"}]), [])
        self.assertTrue(compare(ref, [{"TI": "谁知道？"}]))
        self.assertTrue(compare([{"TI": "A part"}], [{"TI": "Apart"}]))

    def test_author_block_and_lost_prefix(self):
        refs = [{"T1": "A full title"}, {"T1": "Part one: Part two"}]
        wrong = [{"T1": "Example University user@example.invalid"}, {"T1": "Part two"}]
        errors = "\n".join(compare(refs, wrong))
        self.assertIn("email address", errors)
        self.assertNotIn("user@", errors)
        self.assertIn("subtitle only", errors)

    def test_same_title_conflicting_work(self):
        ref = {"T1": "Organizational Memory", "DO": "10.1234/a", "Y1": "1991"}
        actual = dict(ref, DO="10.1234/b", Y1="2006")
        self.assertEqual(len(compare([ref], [actual])), 2)
        self.assertEqual(compare([ref], [{"T1": ref["T1"]}]), [])

    def test_duplicate_does_not_cover_missing_record(self):
        a, b = {"T1": "Study A"}, {"T1": "Study B"}
        errors = compare([a, b], [a, a])
        self.assertEqual(len(errors), 2)
        self.assertIn("duplicate", errors[0])
        self.assertIn("Reference #2", errors[1])
        with self.assertRaises(ValueError):
            compare([a, a], [a, a])

    def test_bad_title_still_fails_with_matching_doi(self):
        expected = [{"T1": "A paper", "DO": "10.1234/a"}]
        self.assertTrue(compare(expected, [{"DO": "10.1234/a"}]))


if __name__ == "__main__":
    unittest.main()
