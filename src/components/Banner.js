import "./Banner.css";

const Banner = () => {
  return (
    <div className="banner">
      <div className="banner-content">
        <h1 className="banner-title">Bahubali</h1>

        <div className="banner-buttons">
          <button className="banner-button">Play</button>
          <button className="banner-button">My List</button>
        </div>

        <p className="banner-description">
          Baahubali is an epic Indian historical fantasy film that follows the journey of Shivudu, a young man who discovers his royal heritage and learns that he is the son of the legendary warrior Amarendra Baahubali. As he uncovers the secrets of the kingdom of Mahishmati, he faces powerful enemies and fights to reclaim his rightful legacy.....
        </p>
      </div>

      <div className="banner-fade-bottom"></div>
    </div>
  );
};

export default Banner;