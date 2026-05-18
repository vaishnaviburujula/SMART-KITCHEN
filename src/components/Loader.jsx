import { ClipLoader } from 'react-spinners';

const Loader = ({ loading }) => {
  if (!loading) return null;

  return (
    <div className="loader-container">
      <ClipLoader color="#ff6b6b" size={60} speedMultiplier={1.5} />
    </div>
  );
};

export default Loader;
