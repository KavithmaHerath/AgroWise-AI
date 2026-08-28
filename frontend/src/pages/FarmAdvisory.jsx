const advisoryData = [
  {
    icon: "🧪",
    title: "Soil & Nutrient Management",
    type: "soil",
    description:
      "Healthy soil provides the foundation for strong crop growth.",
    tips: [
      "Test soil properties before applying large amounts of fertiliser.",
      "Maintain balanced nitrogen, phosphorus and potassium levels.",
      "Add suitable organic matter to improve soil structure.",
      "Avoid excessive fertiliser application.",
    ],
  },
  {
    icon: "💧",
    title: "Water Management",
    type: "water",
    description:
      "Efficient water management helps crops receive the moisture they need.",
    tips: [
      "Water according to crop requirements and local conditions.",
      "Avoid unnecessary over-irrigation.",
      "Check soil moisture before watering.",
      "Maintain proper drainage to reduce waterlogging.",
    ],
  },
  {
    icon: "🌡️",
    title: "Temperature Management",
    type: "temperature",
    description:
      "Temperature can strongly influence crop growth and productivity.",
    tips: [
      "Choose crops suitable for your local climate.",
      "Monitor unusually high or low temperatures.",
      "Provide suitable shade where appropriate.",
      "Protect sensitive crops during extreme weather conditions.",
    ],
  },
  {
    icon: "🧪",
    title: "Soil pH Management",
    type: "ph",
    description:
      "Maintaining an appropriate soil pH can improve nutrient availability.",
    tips: [
      "Test soil pH before making major soil amendments.",
      "Use suitable amendments based on soil test results.",
      "Avoid making sudden or excessive pH changes.",
      "Select crops that are compatible with the soil condition.",
    ],
  },
  {
    icon: "🌧️",
    title: "Rainfall & Drainage",
    type: "rain",
    description:
      "Rainfall patterns should be considered when planning irrigation and drainage.",
    tips: [
      "Monitor rainfall and adjust irrigation when necessary.",
      "Ensure fields have suitable drainage.",
      "Avoid excessive irrigation after heavy rainfall.",
      "Prepare drainage channels in areas prone to waterlogging.",
    ],
  },
  {
    icon: "🐛",
    title: "Pest & Disease Prevention",
    type: "pest",
    description:
      "Regular monitoring can help identify agricultural problems early.",
    tips: [
      "Inspect crops regularly for unusual changes.",
      "Remove heavily affected plant material where appropriate.",
      "Maintain field hygiene.",
      "Use integrated pest management practices whenever possible.",
    ],
  },
];

const quickTips = [
  {
    icon: "📋",
    title: "Plan Before Planting",
    text:
      "Consider soil conditions, climate, water availability and crop requirements before planting.",
  },
  {
    icon: "🔍",
    title: "Monitor Regularly",
    text:
      "Regularly inspect crops, soil moisture and environmental conditions so problems can be identified early.",
  },
  {
    icon: "♻️",
    title: "Farm Sustainably",
    text:
      "Use resources efficiently and reduce unnecessary water, fertiliser and chemical use.",
  },
  {
    icon: "📊",
    title: "Use Your Data",
    text:
      "Use your AgroWise AI recommendations together with local agricultural knowledge and soil information.",
  },
];

function FarmAdvisory() {
  return (
    <main className="page-container advisory-page">

      {/* ==========================================
          PAGE HEADER
      ========================================== */}

      <section className="page-header">

        <div className="section-icon">
          🧑‍🌾
        </div>

        <h1>
          Farm Advisory
        </h1>

        <p>
          Practical agricultural guidance to help
          farmers make smarter decisions about soil,
          water, climate and crop management.
        </p>

      </section>


      {/* ==========================================
          IMPORTANT NOTE
      ========================================== */}

      <section className="advisory-notice">

        <div className="notice-icon">
          💡
        </div>

        <div>

          <h3>
            Smart Farming Guidance
          </h3>

          <p>
            These recommendations provide general
            agricultural guidance. For important farm
            decisions, consider local conditions,
            soil-test results and advice from qualified
            agricultural professionals.
          </p>

        </div>

      </section>


      {/* ==========================================
          ADVISORY CARDS
      ========================================== */}

      <section className="advisory-section">

        <div className="section-heading advisory-heading">

          <div className="section-icon">
            🌱
          </div>

          <h2>
            Practical Farm Advice
          </h2>

          <p>
            Review important areas of crop and farm
            management.
          </p>

        </div>


        <div className="advisory-grid">

          {advisoryData.map((advisory) => (

            <article
              className={`advisory-card ${advisory.type}`}
              key={advisory.title}
            >

              <div className="advisory-card-header">

                <div className="advisory-icon">
                  {advisory.icon}
                </div>

                <span>
                  Advisory
                </span>

              </div>

              <h3>
                {advisory.title}
              </h3>

              <p className="advisory-description">
                {advisory.description}
              </p>

              <ul>

                {advisory.tips.map(
                  (tip, index) => (
                    <li key={index}>
                      <span>
                        ✓
                      </span>

                      {tip}
                    </li>
                  )
                )}

              </ul>

            </article>

          ))}

        </div>

      </section>


      {/* ==========================================
          QUICK FARMING TIPS
      ========================================== */}

      <section className="quick-advice">

        <div className="section-heading">

          <div className="section-icon">
            ⭐
          </div>

          <h2>
            Quick Farming Tips
          </h2>

          <p>
            Simple habits that can support better
            farm management.
          </p>

        </div>


        <div className="quick-tip-grid">

          {quickTips.map((tip) => (

            <div
              className="quick-tip-card"
              key={tip.title}
            >

              <div className="quick-tip-icon">
                {tip.icon}
              </div>

              <div>

                <h3>
                  {tip.title}
                </h3>

                <p>
                  {tip.text}
                </p>

              </div>

            </div>

          ))}

        </div>

      </section>


      {/* ==========================================
          AGROWISE AI CTA
      ========================================== */}

      <section className="advisory-cta">

        <div>

          <span className="advisory-cta-label">
            🤖 AGROWISE AI
          </span>

          <h2>
            Need a crop recommendation?
          </h2>

          <p>
            Enter your soil and environmental
            conditions to receive an AI-powered
            crop recommendation.
          </p>

        </div>

        <a
          href="/recommendation"
          className="advisory-cta-button"
        >
          Get Recommendation →
        </a>

      </section>

    </main>
  );
}

export default FarmAdvisory;