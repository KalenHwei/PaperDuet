# Check titles in a RefMan export

This is a black-box regression check for the PDF import and citation export path.
It works with the released desktop app. The checker needs Python 3.9 or newer
and uses only the standard library.

## Reproduce

1. Import these five publisher PDFs into a test library. Use the PDF files
   directly so a bibliography manager does not supply titles.
2. Wait for the shelf to finish organizing them. Select just these five papers.
   Choose **Export citations → RefMan** and save the file as `export.ris`.
3. From the repository root, run `python tests/citations/check.py export.ris`.
   The checker also accepts several single-paper exports in any order.

| # | Source PDF | What to check |
|---|---|---|
| 1 | [INMS](https://aclanthology.org/2026.aacl-long.108.pdf) | Keep the title above the author and affiliation lines. |
| 2 | [ToM-SSI](https://aclanthology.org/2025.emnlp-main.1642.pdf) | Exclude the authors, contact address and abstract heading. |
| 3 | [From Recall to Forgetting](https://aclanthology.org/2026.findings-acl.1337.pdf) | Keep both lines of the title, including the prefix before the colon. |
| 4 | [项目知识转移研究综述](https://cjis.sem.tsinghua.edu.cn/vol29-10.pdf) | The [journal contents](https://cjis.sem.tsinghua.edu.cn/info/1009/1071.htm) list the 2023 article on pages 162–188. A match on the WoS subtitle alone can point to a different article. |
| 5 | [Equilibria in Heterogeneous Nonmonotonic Multi-Context Systems](https://cdn.aaai.org/AAAI/2007/AAAI07-060.pdf) | Positive control for a complete title. |

## Interpret the result

`expected.ris` contains only the fields used for identification and links to
the public sources. Each expected title must occur once. Case, whitespace,
Unicode compatibility forms and a trailing period are normalized. A conflicting
year or DOI is reported when both records supply that field. Missing optional
fields are allowed. Title-only matching cannot distinguish editions with the
same title, so use a reference set with unique titles.

Exit status is 0 on a match, 1 for discrepancies and 2 for unreadable input.
Diagnostics use record numbers to avoid printing contact details picked up as
titles. The checker reads local files without contacting any services or
changing the library.

To check another set, pass a verified RIS file for exactly that set.

```sh
python tests/citations/check.py --reference trusted.ris export.ris
python -m unittest discover -s tests/citations
```
