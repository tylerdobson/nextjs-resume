export default function Home() {
  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      <main className="max-w-3xl mx-auto bg-white rounded-lg shadow-sm">
        {/* Header: name, title, and contact info */}
        <header className="bg-gray-900 text-white px-8 py-8 rounded-t-lg">
          <h1 className="text-3xl font-bold tracking-tight mb-1">Tyler Dobson</h1>
          <p className="text-gray-300 text-lg mb-4">
            Business Analytics &amp; Information Systems Student
          </p>
          <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-gray-300">
            <span>Tampa, FL</span>
            <span>215-821-0071</span>
            <a
              href="mailto:tydobson41@gmail.com"
              className="text-blue-300 hover:text-blue-200 underline"
            >
              tydobson41@gmail.com
            </a>
            <a
              href="https://github.com/tylerdobson"
              className="text-blue-300 hover:text-blue-200 underline"
            >
              GitHub
            </a>
            <a
              href="https://linkedin.com/in/tylerdobson"
              className="text-blue-300 hover:text-blue-200 underline"
            >
              LinkedIn
            </a>
            <a
              href="https://tylerdobson.github.io"
              className="text-blue-300 hover:text-blue-200 underline"
            >
              Portfolio
            </a>
          </div>
        </header>

        <div className="px-8 py-8">
          {/* Summary */}
          <section>
            <h2 className="text-xl font-semibold text-gray-900 uppercase tracking-wide border-b border-gray-200 pb-2 mb-3">
              Summary
            </h2>
            <p className="text-gray-700 leading-relaxed">
              Business Analytics &amp; Information Systems student at the
              University of South Florida targeting
              Summer 2026 internships across analytics, business intelligence,
              and AI-enabled automation. Built 12+ end-to-end portfolio projects
              spanning Python, SQL, Tableau, Streamlit, and reproducible ETL,
              including a $2.30M sales forecasting analysis and a 1,631-listing
              market intelligence dashboard with a SQLite-backed Streamlit
              interface.
            </p>
          </section>

          {/* Education */}
          <section className="border-t border-gray-200 pt-6 mt-6">
            <h2 className="text-xl font-semibold text-gray-900 uppercase tracking-wide border-b border-gray-200 pb-2 mb-3">
              Education
            </h2>
            <div className="flex justify-between flex-wrap">
              <h3 className="font-semibold text-gray-900">
                University of South Florida
              </h3>
              <span className="text-sm text-gray-500">Expected May 2027</span>
            </div>
            <p className="text-gray-700">
              B.S. in Business Analytics &amp; Information Systems — Tampa, FL
            </p>
            <p className="text-sm text-gray-600 mt-1">
              Relevant Coursework: Business Analytics, Information Systems, Data
              Analysis, SQL &amp; Databases, Programming Fundamentals (Python,
              Java), Statistics
            </p>
          </section>

          {/* Experience */}
          <section className="border-t border-gray-200 pt-6 mt-6">
            <h2 className="text-xl font-semibold text-gray-900 uppercase tracking-wide border-b border-gray-200 pb-2 mb-3">
              Experience
            </h2>

            <div className="mb-4">
              <div className="flex justify-between flex-wrap">
                <h3 className="font-semibold text-gray-900">
                  Bar Back — Oak View Group
                </h3>
                <span className="text-sm text-gray-500">Jan 2026 – Present</span>
              </div>
              <p className="text-sm text-gray-600 mb-1">Tampa, FL · Part-Time</p>
              <ul className="list-disc list-inside text-gray-700 space-y-1">
                <li>
                  Support inventory and beverage operations during large-scale
                  events with 15,000–20,000+ attendees.
                </li>
                <li>
                  Organize, track, and restock tens of thousands of products
                  across multiple service areas.
                </li>
                <li>
                  Maintain efficient service flow under time-sensitive event
                  conditions through coordination and operational support.
                </li>
              </ul>
            </div>

            <div>
              <div className="flex justify-between flex-wrap">
                <h3 className="font-semibold text-gray-900">
                  Bartender — Legends Global
                </h3>
                <span className="text-sm text-gray-500">May 2024 – Present</span>
              </div>
              <p className="text-sm text-gray-600 mb-1">
                Philadelphia, PA · Part-Time
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-1">
                <li>
                  Deliver beverage service during events approaching 20,000
                  attendees while maintaining speed, accuracy, and consistency.
                </li>
                <li>
                  Process 200+ transactions per shift across multiple POS
                  systems including Clover, Toast, and Micros.
                </li>
                <li>
                  Support event operations through efficient execution and team
                  coordination during peak-volume periods.
                </li>
              </ul>
            </div>
          </section>

          {/* Projects */}
          <section className="border-t border-gray-200 pt-6 mt-6">
            <h2 className="text-xl font-semibold text-gray-900 uppercase tracking-wide border-b border-gray-200 pb-2 mb-3">
              Projects
            </h2>

            <div className="space-y-4">
              <div>
                <h3 className="font-semibold text-gray-900">
                  Decision Intelligence Lab{" "}
                  <span className="font-normal text-sm text-gray-500">
                    Python, pandas, pytest
                  </span>
                </h3>
                <p className="text-gray-700">
                  Engineered modular KPI, forecasting, scenario-analysis, and
                  recommendation engines over a 1,728-record dataset, with pytest
                  coverage across analysis modules for reproducibility.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-gray-900">
                  Airbnb Market Intelligence Dashboard{" "}
                  <span className="font-normal text-sm text-gray-500">
                    Python, SQL, SQLite, Streamlit
                  </span>
                </h3>
                <p className="text-gray-700">
                  Analyzed 1,631 listings to surface pricing, occupancy, and
                  revenue patterns ($179.46 avg nightly rate, ~$37.66M revenue
                  proxy) in an interactive Streamlit dashboard backed by a SQLite
                  warehouse.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-gray-900">
                  Tableau Forecasting &amp; Discount Analysis{" "}
                  <span className="font-normal text-sm text-gray-500">
                    Tableau
                  </span>
                </h3>
                <p className="text-gray-700">
                  Analyzed $2.30M in sales (+13.6% YoY) across regions and
                  segments at a 12.4% margin, with a forecast projecting ~$415K
                  in profit to support business planning.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-gray-900">
                  SEC Financial Statement ETL Pipeline{" "}
                  <span className="font-normal text-sm text-gray-500">
                    Python, ETL
                  </span>
                </h3>
                <p className="text-gray-700">
                  Built an end-to-end pipeline ingesting SEC EDGAR filings into
                  structured balance sheet, income statement, and cash flow
                  tables with reproducible, documented transformations.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-gray-900">
                  Spotify Analytics{" "}
                  <span className="font-normal text-sm text-gray-500">
                    Python, Spotipy, SQLite, Streamlit, Plotly
                  </span>
                </h3>
                <p className="text-gray-700">
                  Built audio-feature, popularity, and listening-trend analyses
                  with a Streamlit visualization layer and SQLite persistence.
                </p>
              </div>
            </div>
          </section>

          {/* Skills */}
          <section className="border-t border-gray-200 pt-6 mt-6">
            <h2 className="text-xl font-semibold text-gray-900 uppercase tracking-wide border-b border-gray-200 pb-2 mb-3">
              Technical Skills
            </h2>
            <ul className="text-gray-700 space-y-1">
              <li>
                <span className="font-semibold">Languages:</span> Python, SQL,
                R, JavaScript, HTML/CSS, Java
              </li>
              <li>
                <span className="font-semibold">Data &amp; Analytics:</span>{" "}
                pandas, ETL pipelines, data cleaning, KPI design, exploratory
                data analysis
              </li>
              <li>
                <span className="font-semibold">BI &amp; Visualization:</span>{" "}
                Tableau, Power BI, Streamlit, Plotly, Excel
              </li>
              <li>
                <span className="font-semibold">Databases:</span> SQLite,
                warehouse-style schemas, joins, aggregations, reusable views
              </li>
              <li>
                <span className="font-semibold">AI &amp; Automation:</span>{" "}
                Claude Code, Codex, Cursor, prompt engineering, n8n, Zapier
              </li>
              <li>
                <span className="font-semibold">Tools:</span> Git, GitHub, VS
                Code, PowerShell, pytest, Markdown
              </li>
            </ul>
          </section>

          {/* Certifications */}
          <section className="border-t border-gray-200 pt-6 mt-6">
            <h2 className="text-xl font-semibold text-gray-900 uppercase tracking-wide border-b border-gray-200 pb-2 mb-3">
              Certifications
            </h2>
            <ul className="list-disc list-inside text-gray-700 space-y-1">
              <li>
                Programming with Python Professional Certificate — OpenEDG Python
                Institute (May 2026)
              </li>
              <li>
                Career Essentials in Data Analysis — Microsoft &amp; LinkedIn
                (Apr 2026)
              </li>
              <li>
                Career Essentials in GitHub Professional Certificate — GitHub
                (Apr 2026)
              </li>
            </ul>
          </section>

          {/* Leadership */}
          <section className="border-t border-gray-200 pt-6 mt-6">
            <h2 className="text-xl font-semibold text-gray-900 uppercase tracking-wide border-b border-gray-200 pb-2 mb-3">
              Leadership
            </h2>

            <div className="mb-4">
              <div className="flex justify-between flex-wrap">
                <h3 className="font-semibold text-gray-900">
                  Global Career Accelerator Student
                </h3>
                <span className="text-sm text-gray-500">May 2026 – Present</span>
              </div>
              <p className="text-sm text-gray-600 mb-1">
                The Global Career Accelerator · Tampa, FL (Remote) · Part-Time
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-1">
                <li>
                  Selected for a USF/Podium credit-bearing externship; building
                  production-style SQL and Python (pandas, NumPy) skills through
                  industry-partner projects with Intel and The Recording Academy.
                </li>
                <li>
                  Collaborate with a global student cohort under
                  industry-practitioner mentorship to deliver client analyses on
                  Grammy.com content and audience strategy.
                </li>
              </ul>
            </div>

            <ul className="list-disc list-inside text-gray-700 space-y-1">
              <li>
                Social Resources Chair, Alpha Epsilon Pi Fraternity (Psi Phi) —
                Nov 2025 – Present
              </li>
              <li>
                National Society of Leadership and Success (NSLS) — Sep 2024 –
                Present
              </li>
              <li>
                Future Business Leaders of America, USF Chapter — Member
              </li>
            </ul>
          </section>
        </div>

        {/* Footer */}
        <footer className="border-t border-gray-200 px-8 py-6 text-center text-sm text-gray-500">
          <p>Tyler Dobson · Tampa, FL · tydobson41@gmail.com</p>
        </footer>
      </main>
    </div>
  );
}
