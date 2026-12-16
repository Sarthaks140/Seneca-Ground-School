# Seneca Ground School

The [published academy](https://sarthaks140.github.io/Seneca-Ground-School/) runs directly from the repository. A static HTTP server is required because the reader fetches files on demand. There is no build step for an ordinary lesson edit.

## Study material

The 81 lesson positions are stable. Indices 0–27 cover the airplane and RSA, 28–45 cover emergency scenarios, 46–62 cover PHAK and 63–80 cover AFH. The original guide files supply the base material. The additional teaching passages in principles.js and paired oral problems in cases.js are joined to them by course.js. Changing their order also affects progress saved in an existing browser. Questions and examples are independent study material. The labs use illustrative assumptions and are unsuitable for flight planning, dispatch decisions or maintenance.

| Source | Edition | PDF pages | Reader key |
| --- | --- | ---: | --- |
| [Pilot’s Handbook of Aeronautical Knowledge](https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/phak) | FAA-H-8083-25C | 522 | p |
| [Airplane Flying Handbook](https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/airplane_handbook) | FAA-H-8083-3C | 406 | f |
| [AMT Powerplant](https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/amt_powerplant_handbook.pdf) | FAA-H-8083-32B | 500 | e |
| [AMT Airframe](https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/FAA-H-8083-31B_Aviation_Maintenance_Technician_Handbook.pdf) | FAA-H-8083-31B | 1,052 | a |

The reader reproduces these FAA editions as compressed page images, including the acknowledgments and illustration credits in each book. Indexes use PDF positions. PHAK and AFH headings come from the printed contents. AMT headings use PDF bookmarks. A section jump goes to its page and several sections may share a page. Reflowed text and search use automatic extraction. Check the page image and publisher PDF for wording, equations, figures, columns and tables. Use the FAA publication pages to check revisions and current addenda. Check current rules and live products separately.

## Aircraft authority

Piper 761-577 is the supplied information manual for PA-34-200 serial numbers 34-7450001 through 34-7450220. Its approved VB-563 portion includes limitations at PDF 55–60, normal procedures beginning at 61, emergency procedures at 65–74, special procedures at 75–76, performance at 77 and supplements beginning at 79. The supplied VB-552 weight and balance section starts at PDF 91. The specific airplane's current approved data and markings control.

Phoenix East Aviation PA-34-200 Flight Standards Manual, Rev. 3, September 2025 is used for school training context. Its full text is not distributed here. Its staged flap calls must not be used to exceed the 125 MPH CAS maximum in VB-563 page 3-2. Read the specific propeller overspeed procedure on page 3-20 separately from the school treatment in FSM 4.18. The AFM describes a condition where feathering is unavailable. The training notes are not a substitute checklist. Verify aircraft eligibility, equipment and revisions with the current documents and a qualified instructor.

Powerplant PDF 103–106 covers Bendix/Precision injection. Compare [Precision Airmotive 15-338E](https://precisionairmotive.com/wp-content/uploads/2019/06/15-338e.pdf) and the [manufacturer schematic](https://precisionairmotive.com/wp-content/uploads/2019/06/WALLCHART_rsa.pdf). The AMT propeller drawings at PDF 295 and 301–302 and the Airframe gear drawings at PDF 749–750 illustrate general mechanisms. Piper PDF 19–24, 27 and 31 establish the installation context. The academy plan view and interactive diagrams are simplified teaching drawings.

## Rebuild and checks

Use Python with PyMuPDF and an AVIF-capable Pillow. Run the scripts in the repository root. Place the linked PDFs in a sibling directory named refs using the local names below. When changing an edition, start with a new refs/avif cache and review all page ranges and cross-references. Index generation uses layout information specific to these editions. Page bundles contain eight 32-bit little-endian lengths followed by the AVIF images in order. Only the final pack of each volume can have unused slots. The search extracts are grouped by 100 pages.

```sh
python scripts/index_books.py
python scripts/render.py
python scripts/check_books.py --decode
python scripts/test_site.py
```

The last test needs Playwright with Chromium. Set CHROME to use an existing browser executable. The test serves the site on a loopback port unless SITE is provided. It checks the lesson layout at seven widths, scenario grading, reading modes, search, bookmarks, progress, both standalone trainers and lab controls.

### Source SHA-256

```text
247929cace0ab56b376e683eba540cc4c8f39f199ab35414e8b604e24f395cb7  phak.pdf
90dda95dcbe992bd798f1932b02b5a02d620d8344565c0516a6917f29dea1f8d  afh.pdf
7fe4ee09e6593af9307df1d1088d93be39ffa3839ad376ed975c0c952a066eb2  amt_powerplant_handbook.pdf
e5adb2696b545344b42bf7bf93c113ea94ff1456e8f8f772a6b6b02e243c4f13  FAA-H-8083-31B_Aviation_Maintenance_Technician_Handbook.pdf
f68ede9b04e9e2c3637caa07a5f26d6664fdd7650147794cc84d91c66fd1f2b2  POH-761-577.pdf
```
