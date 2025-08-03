import React, { useEffect, useState } from 'react';
import './S1_Meal.css';

const S1_Meal = () => {
  const [mealData, setMealData] = useState([]);
  const [selectedArea, setSelectedArea] = useState('Canadian'); // Default area

  useEffect(() => {
    const fetchDataAPI = async () => {
      try {
        const response = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?a=${selectedArea}`);
        const data = await response.json();
        setMealData(data.meals || []); // fallback to empty array if no meals
      } catch (error) {
        console.error('Error fetching meal data:', error);
        setMealData([]);
      }
    };

    fetchDataAPI();
  }, [selectedArea]); // fetch again whenever area changes

  const areas = ['All', 'Indian', 'Canadian', 'American', 'Thai', 'British', 'Russian'];

  return (
    <>
      <h1 className="text-center my-3">{selectedArea === 'All' ? 'All Meals' : `${selectedArea} Meals`}</h1>

      <div className="text-center my-3">
        {areas.map((area) => (
          <button
            key={area}
            onClick={() => setSelectedArea(area === 'All' ? 'Canadian' : area)} // default to Canadian for All
            type="button"
            className="btn btn-outline-primary mx-2"
          >
            {area}
          </button>
        ))}
      </div>

      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '2rem',
        textAlign: 'center',
        margin: 'auto',
        maxWidth: '1200px'
      }}>
        {mealData.length > 0 ? (
          mealData.map((meal) => (
            <div key={meal.idMeal} style={{ textAlign: 'center', maxWidth: '250px' }}>
              <img
                src={meal.strMealThumb}
                alt={meal.strMeal}
                style={{ width: '100%', borderRadius: '10px', border: '2px solid blue' }}
              />
              <h4 className="mt-2">{meal.strMeal}</h4>
            </div>
          ))
        ) : (
          <h3>No meals found</h3>
        )}
      </div>
    </>
  );
};

export default S1_Meal;
