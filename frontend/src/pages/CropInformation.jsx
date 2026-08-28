import { useMemo, useState } from "react";

function CropInformation() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] =
    useState("All");

  const crops = [
    {
      name: "Rice",
      emoji: "🌾",
      category: "Cereal",
      description:
        "Rice is one of the most important food crops and grows well in warm and humid conditions.",
      temperature: "20–35°C",
      humidity: "70–90%",
      ph: "5.5–7.0",
      rainfall: "150–300 mm",
      soil:
        "Clayey or loamy soil with good water-retention capacity.",
      season:
        "Best suited to warm growing seasons with sufficient water availability.",
      tips: [
        "Maintain adequate water availability.",
        "Use healthy and suitable seeds.",
        "Monitor weeds during early growth.",
        "Apply nutrients according to soil requirements.",
      ],
    },

    {
      name: "Maize",
      emoji: "🌽",
      category: "Cereal",
      description:
        "Maize is a versatile cereal crop that requires warm temperatures and adequate moisture.",
      temperature: "18–32°C",
      humidity: "50–80%",
      ph: "5.5–7.5",
      rainfall: "500–1200 mm",
      soil:
        "Well-drained loamy soil rich in organic matter.",
      season:
        "Can be grown during warm seasons when adequate moisture is available.",
      tips: [
        "Ensure good drainage.",
        "Provide sufficient sunlight.",
        "Control weeds during early development.",
        "Monitor plants for common pests.",
      ],
    },

    {
      name: "Wheat",
      emoji: "🌾",
      category: "Cereal",
      description:
        "Wheat is a major cereal crop that generally performs well in cooler and moderately dry conditions.",
      temperature: "12–25°C",
      humidity: "40–70%",
      ph: "6.0–7.5",
      rainfall: "450–1000 mm",
      soil:
        "Well-drained loamy soil with good fertility.",
      season:
        "Usually associated with cooler growing periods.",
      tips: [
        "Avoid waterlogged soil.",
        "Maintain balanced soil nutrients.",
        "Monitor fungal diseases in humid conditions.",
        "Harvest at the appropriate maturity stage.",
      ],
    },

    {
      name: "Cotton",
      emoji: "🌿",
      category: "Cash Crop",
      description:
        "Cotton is an important fibre crop requiring warm temperatures and a relatively long growing period.",
      temperature: "21–35°C",
      humidity: "50–80%",
      ph: "5.5–8.0",
      rainfall: "500–1200 mm",
      soil:
        "Deep, fertile and well-drained soil.",
      season:
        "Performs best under warm conditions with adequate moisture.",
      tips: [
        "Maintain suitable soil moisture.",
        "Monitor for insect pests.",
        "Avoid excessive irrigation.",
        "Use appropriate nutrient management.",
      ],
    },

    {
      name: "Chickpea",
      emoji: "🫘",
      category: "Pulse",
      description:
        "Chickpea is a pulse crop that generally performs well in relatively dry conditions and well-drained soils.",
      temperature: "15–30°C",
      humidity: "40–70%",
      ph: "6.0–8.0",
      rainfall: "400–800 mm",
      soil:
        "Well-drained loamy or sandy-loam soil.",
      season:
        "Often suitable for cooler and relatively dry growing periods.",
      tips: [
        "Avoid excessive irrigation.",
        "Use well-drained fields.",
        "Maintain appropriate soil fertility.",
        "Monitor for fungal and insect problems.",
      ],
    },

    {
      name: "Kidney Beans",
      emoji: "🫘",
      category: "Pulse",
      description:
        "Kidney beans are legumes that require moderate temperatures and well-drained fertile soil.",
      temperature: "18–30°C",
      humidity: "50–75%",
      ph: "6.0–7.5",
      rainfall: "500–1000 mm",
      soil:
        "Fertile, well-drained loamy soil.",
      season:
        "Suitable for moderate and warm growing conditions.",
      tips: [
        "Avoid waterlogging.",
        "Provide adequate sunlight.",
        "Monitor for pests.",
        "Maintain consistent moisture during development.",
      ],
    },

    {
      name: "Lentil",
      emoji: "🌱",
      category: "Pulse",
      description:
        "Lentil is a nutritious pulse crop that generally prefers cooler temperatures and moderate moisture.",
      temperature: "15–25°C",
      humidity: "40–70%",
      ph: "6.0–7.5",
      rainfall: "300–700 mm",
      soil:
        "Well-drained loamy soil.",
      season:
        "Generally suited to cooler growing conditions.",
      tips: [
        "Avoid excessive moisture.",
        "Use well-drained land.",
        "Control weeds early.",
        "Monitor for disease development.",
      ],
    },

    {
      name: "Pigeon Peas",
      emoji: "🌿",
      category: "Pulse",
      description:
        "Pigeon pea is a drought-tolerant legume commonly cultivated in warm climates.",
      temperature: "20–35°C",
      humidity: "50–80%",
      ph: "5.5–7.5",
      rainfall: "600–1000 mm",
      soil:
        "Well-drained soil with moderate fertility.",
      season:
        "Performs well in warm conditions and can tolerate relatively dry periods.",
      tips: [
        "Provide good drainage.",
        "Monitor soil moisture.",
        "Control weeds.",
        "Check plants regularly for pests.",
      ],
    },

    {
      name: "Mango",
      emoji: "🥭",
      category: "Fruit",
      description:
        "Mango is a tropical fruit crop that grows best in warm conditions with good sunlight.",
      temperature: "24–35°C",
      humidity: "50–80%",
      ph: "5.5–7.5",
      rainfall: "750–2500 mm",
      soil:
        "Deep, fertile and well-drained soil.",
      season:
        "Requires warm conditions and good sunlight for healthy development.",
      tips: [
        "Choose a sunny planting location.",
        "Avoid waterlogged soil.",
        "Prune trees when appropriate.",
        "Monitor flowers and fruits for pests.",
      ],
    },

    {
      name: "Banana",
      emoji: "🍌",
      category: "Fruit",
      description:
        "Banana is a tropical crop requiring warm temperatures, moisture and fertile soil.",
      temperature: "20–35°C",
      humidity: "60–90%",
      ph: "5.5–7.5",
      rainfall: "1000–2500 mm",
      soil:
        "Deep, fertile and well-drained soil with good moisture retention.",
      season:
        "Suitable for warm tropical environments.",
      tips: [
        "Maintain sufficient soil moisture.",
        "Provide adequate nutrients.",
        "Protect plants from strong winds.",
        "Remove damaged leaves when necessary.",
      ],
    },

    {
      name: "Apple",
      emoji: "🍎",
      category: "Fruit",
      description:
        "Apple is a temperate fruit crop that generally requires cooler conditions for successful production.",
      temperature: "10–25°C",
      humidity: "50–80%",
      ph: "5.5–7.0",
      rainfall: "500–1000 mm",
      soil:
        "Well-drained loamy soil rich in organic matter.",
      season:
        "Best suited to suitable temperate climates.",
      tips: [
        "Choose an appropriate variety for the climate.",
        "Maintain good soil drainage.",
        "Prune trees properly.",
        "Monitor for pests and diseases.",
      ],
    },

    {
      name: "Grapes",
      emoji: "🍇",
      category: "Fruit",
      description:
        "Grapes grow well in sunny conditions and require suitable soil drainage.",
      temperature: "15–35°C",
      humidity: "40–70%",
      ph: "5.5–7.5",
      rainfall: "500–1000 mm",
      soil:
        "Well-drained sandy-loam or loamy soil.",
      season:
        "Requires adequate sunlight and controlled moisture.",
      tips: [
        "Provide strong sunlight.",
        "Avoid excessive water around roots.",
        "Use appropriate support systems.",
        "Monitor for fungal diseases.",
      ],
    },

    {
      name: "Watermelon",
      emoji: "🍉",
      category: "Fruit",
      description:
        "Watermelon is a warm-season crop requiring sufficient sunlight, warmth and moisture.",
      temperature: "21–35°C",
      humidity: "50–80%",
      ph: "6.0–7.5",
      rainfall: "400–800 mm",
      soil:
        "Sandy-loam soil with good drainage.",
      season:
        "Best grown during warm and sunny periods.",
      tips: [
        "Provide sufficient sunlight.",
        "Maintain consistent moisture.",
        "Avoid waterlogging.",
        "Monitor developing fruits.",
      ],
    },

    {
      name: "Coffee",
      emoji: "☕",
      category: "Cash Crop",
      description:
        "Coffee is a tropical crop that prefers moderate temperatures and suitable rainfall.",
      temperature: "18–28°C",
      humidity: "60–90%",
      ph: "5.0–6.5",
      rainfall: "1500–2500 mm",
      soil:
        "Deep, fertile and well-drained soil rich in organic matter.",
      season:
        "Suitable for warm tropical regions with adequate rainfall.",
      tips: [
        "Maintain soil organic matter.",
        "Provide appropriate shade where needed.",
        "Ensure good drainage.",
        "Monitor plants for pests and diseases.",
      ],
    },

    {
      name: "Coconut",
      emoji: "🥥",
      category: "Cash Crop",
      description:
        "Coconut is a tropical plantation crop requiring warm temperatures and sufficient moisture.",
      temperature: "22–32°C",
      humidity: "70–90%",
      ph: "5.5–7.5",
      rainfall: "1500–2500 mm",
      soil:
        "Well-drained sandy or loamy soil.",
      season:
        "Well suited to tropical environments.",
      tips: [
        "Ensure adequate moisture.",
        "Maintain soil fertility.",
        "Avoid prolonged waterlogging.",
        "Regularly inspect palms for pests.",
      ],
    },

    {
      name: "Tomato",
      emoji: "🍅",
      category: "Vegetable",
      description:
        "Tomato is a popular vegetable crop that performs well under warm conditions with suitable moisture.",
      temperature: "18–30°C",
      humidity: "50–80%",
      ph: "5.5–7.5",
      rainfall: "400–800 mm",
      soil:
        "Fertile, well-drained loamy soil.",
      season:
        "Suitable for moderate to warm growing conditions.",
      tips: [
        "Provide sufficient sunlight.",
        "Avoid wetting leaves excessively.",
        "Use support for tall varieties.",
        "Monitor for common pests.",
      ],
    },

    {
      name: "Potato",
      emoji: "🥔",
      category: "Vegetable",
      description:
        "Potato is a cool-season crop that prefers moderate temperatures and loose, well-drained soil.",
      temperature: "15–25°C",
      humidity: "50–80%",
      ph: "5.0–6.5",
      rainfall: "500–700 mm",
      soil:
        "Loose, fertile and well-drained sandy-loam soil.",
      season:
        "Generally performs better under cooler conditions.",
      tips: [
        "Avoid waterlogged soil.",
        "Maintain consistent moisture.",
        "Hill soil around plants when appropriate.",
        "Monitor for fungal diseases.",
      ],
    },

    {
      name: "Onion",
      emoji: "🧅",
      category: "Vegetable",
      description:
        "Onion is a widely cultivated vegetable requiring suitable temperatures and well-drained soil.",
      temperature: "13–25°C",
      humidity: "50–70%",
      ph: "6.0–7.0",
      rainfall: "350–600 mm",
      soil:
        "Fertile and well-drained sandy-loam soil.",
      season:
        "Performs well under moderate temperatures.",
      tips: [
        "Avoid excessive irrigation.",
        "Maintain good drainage.",
        "Control weeds regularly.",
        "Allow bulbs to mature before harvesting.",
      ],
    },

    {
      name: "Carrot",
      emoji: "🥕",
      category: "Vegetable",
      description:
        "Carrot is a root vegetable that prefers loose soil and moderate temperatures.",
      temperature: "15–25°C",
      humidity: "50–70%",
      ph: "6.0–7.0",
      rainfall: "400–800 mm",
      soil:
        "Loose, deep and well-drained sandy soil.",
      season:
        "Best suited to moderate and cooler conditions.",
      tips: [
        "Use loose soil for root development.",
        "Avoid stones and compacted soil.",
        "Maintain consistent moisture.",
        "Harvest carefully to avoid root damage.",
      ],
    },
  ];

  const categories = [
    "All",
    "Cereal",
    "Pulse",
    "Fruit",
    "Vegetable",
    "Cash Crop",
  ];

  const filteredCrops = useMemo(() => {
    return crops.filter((crop) => {
      const matchesSearch =
        crop.name
          .toLowerCase()
          .includes(searchTerm.toLowerCase());

      const matchesCategory =
        selectedCategory === "All" ||
        crop.category === selectedCategory;

      return (
        matchesSearch &&
        matchesCategory
      );
    });
  }, [searchTerm, selectedCategory]);

  return (
    <main className="page-container crop-information-page">

      {/* ==========================================
          PAGE HEADER
      ========================================== */}

      <section className="page-header">

        <div className="section-icon">
          🌱
        </div>

        <h1>
          Crop Information
        </h1>

        <p>
          Explore crop profiles, growing conditions,
          soil requirements and practical farming tips.
        </p>

      </section>


      {/* ==========================================
          INTRO CARD
      ========================================== */}

      <section className="crop-intro-card">

        <div className="crop-intro-icon">
          🌾
        </div>

        <div>
          <h2>
            Know Your Crops
          </h2>

          <p>
            Select a crop to learn about its preferred
            temperature, humidity, soil pH, rainfall
            and general cultivation requirements.
          </p>
        </div>

      </section>


      {/* ==========================================
          SEARCH AND FILTER
      ========================================== */}

      <section className="crop-controls">

        <div className="crop-search">

          <label htmlFor="crop-search">
            🔎 Search Crops
          </label>

          <input
            id="crop-search"
            type="text"
            value={searchTerm}
            onChange={(event) =>
              setSearchTerm(
                event.target.value
              )
            }
            placeholder="Search for a crop..."
          />

        </div>


        <div className="crop-filter">

          <label>
            🗂️ Category
          </label>

          <div className="category-buttons">

            {categories.map(
              (category) => (
                <button
                  key={category}
                  type="button"
                  className={
                    selectedCategory ===
                    category
                      ? "category-button active"
                      : "category-button"
                  }
                  onClick={() =>
                    setSelectedCategory(
                      category
                    )
                  }
                >
                  {category}
                </button>
              )
            )}

          </div>

        </div>

      </section>


      {/* ==========================================
          RESULTS SUMMARY
      ========================================== */}

      <div className="crop-results-summary">

        <div>
          <strong>
            {filteredCrops.length}
          </strong>

          <span>
            {filteredCrops.length === 1
              ? " crop found"
              : " crops found"}
          </span>
        </div>

        {(searchTerm ||
          selectedCategory !== "All") && (
          <button
            type="button"
            className="clear-filter-button"
            onClick={() => {
              setSearchTerm("");
              setSelectedCategory(
                "All"
              );
            }}
          >
            ✕ Clear Filters
          </button>
        )}

      </div>


      {/* ==========================================
          CROP GRID
      ========================================== */}

      {filteredCrops.length > 0 ? (

        <section className="crop-grid">

          {filteredCrops.map(
            (crop) => (

              <article
                className="crop-card"
                key={crop.name}
              >

                <div className="crop-card-top">

                  <div className="crop-emoji">
                    {crop.emoji}
                  </div>

                  <span className="crop-category">
                    {crop.category}
                  </span>

                </div>


                <h2>
                  {crop.name}
                </h2>


                <p className="crop-description">
                  {crop.description}
                </p>


                {/* ==================================
                    QUICK CONDITIONS
                ================================== */}

                <div className="crop-conditions">

                  <div className="condition-item">

                    <span>
                      🌡️
                    </span>

                    <div>
                      <small>
                        Temperature
                      </small>

                      <strong>
                        {crop.temperature}
                      </strong>
                    </div>

                  </div>


                  <div className="condition-item">

                    <span>
                      💧
                    </span>

                    <div>
                      <small>
                        Humidity
                      </small>

                      <strong>
                        {crop.humidity}
                      </strong>
                    </div>

                  </div>


                  <div className="condition-item">

                    <span>
                      🧪
                    </span>

                    <div>
                      <small>
                        Soil pH
                      </small>

                      <strong>
                        {crop.ph}
                      </strong>
                    </div>

                  </div>


                  <div className="condition-item">

                    <span>
                      🌧️
                    </span>

                    <div>
                      <small>
                        Rainfall
                      </small>

                      <strong>
                        {crop.rainfall}
                      </strong>
                    </div>

                  </div>

                </div>


                {/* ==================================
                    SOIL
                ================================== */}

                <div className="crop-detail">

                  <h3>
                    🌱 Soil Requirement
                  </h3>

                  <p>
                    {crop.soil}
                  </p>

                </div>


                {/* ==================================
                    SEASON
                ================================== */}

                <div className="crop-detail">

                  <h3>
                    ☀️ Growing Conditions
                  </h3>

                  <p>
                    {crop.season}
                  </p>

                </div>


                {/* ==================================
                    FARMING TIPS
                ================================== */}

                <div className="crop-tips">

                  <h3>
                    💡 Farming Tips
                  </h3>

                  <ul>

                    {crop.tips.map(
                      (tip) => (
                        <li key={tip}>
                          <span>
                            ✓
                          </span>

                          {tip}
                        </li>
                      )
                    )}

                  </ul>

                </div>

              </article>

            )
          )}

        </section>

      ) : (

        /* ==========================================
           NO RESULTS
        ========================================== */

        <section className="crop-no-results">

          <div className="no-results-icon">
            🔎
          </div>

          <h2>
            No crops found
          </h2>

          <p>
            Try another crop name or select a
            different category.
          </p>

          <button
            type="button"
            onClick={() => {
              setSearchTerm("");
              setSelectedCategory(
                "All"
              );
            }}
          >
            Show All Crops
          </button>

        </section>

      )}


      {/* ==========================================
          IMPORTANT NOTE
      ========================================== */}

      <section className="crop-information-note">

        <div className="note-icon">
          ℹ️
        </div>

        <div>

          <h3>
            Agricultural Information
          </h3>

          <p>
            The conditions shown here are general
            reference ranges. Actual crop requirements
            can vary depending on the variety, location,
            soil condition, season and farming practices.
            For the most accurate recommendation, use
            the AgroWise AI recommendation system together
            with local agricultural guidance.
          </p>

        </div>

      </section>

    </main>
  );
}

export default CropInformation;