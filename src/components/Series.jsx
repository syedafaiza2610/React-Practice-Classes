import seriesapi from "../api/seriesapi.json";
import SeriesCard from "./SeriesCard";



const Series = () => {
  return (
    <ul className="grid grid-three--cols">
      {/* parentelement */}
      {seriesapi.map((item) =>
        // child element
        <SeriesCard item ={item} key={item.id} />
      )
      }
    </ul>
  );
};
export default Series;
