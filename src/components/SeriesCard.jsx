import seriesapi from "../api/seriesapi.json";


const SeriesCard = ({ item }) => {
    // console.log(props);
    const { id, name, img_url, rating, description, cast, category, watch_url } = item;
    const ratingClass = rating >= 8.5 ? "super_hit" :"average";
    return (
        <li key={item.key} className="card">
           
                <div>
                    <img src={img_url} alt="" width="40%" height="40%" />
                </div>
                <div className="card-content">
                    <h3>Name:{name}</h3>
                    <h3>Rating:<span className={`rating ${ratingClass}`}>{rating}</span></h3>
                    <p className="text-3xl font-bold underline"><b>Description:</b>{description}</p>
                    <p><b>Cast:</b> {cast}</p>
                    <p><b>Category :</b>{category}</p>
                    <button><a href={watch_url} target="_blank">Watch Now</a></button>

                </div>
        </li>
    );

};




export default SeriesCard;
