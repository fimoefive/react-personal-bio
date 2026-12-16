import PropTypes from 'prop-types';
import React, { useState } from 'react';
import { Button, Alert } from 'reactstrap';
import TechnologyCard from '../components/TechnologyCard';
import TechnologyForm from '../forms/TechnologyForm';

function Technologies({
  admin, technologies, setTechnologies, error
}) {
  const [showAddTech, setAddTech] = useState(false);

  const handleClick = () => {
    setAddTech((prevState) => !prevState);
  };

  return (
    <div className="techView">
      <div className="card-container">
        <br />
        {error
          && <Alert color="danger">
            Unable to load technologies right now. Please check your connection and try again.
          </Alert>
        }
        <div>
          {!showAddTech
            ? <Button className="addTechBtn" admin={admin} onClick={handleClick}>Add Technology</Button>
            : <div>
              <Button className="closeForm" admin={admin} onClick={handleClick}>Close Form</Button>
              <TechnologyForm
                setTechnologies={setTechnologies}
                admin={admin}
              />
            </div>
          }
        </div>

        {technologies.map((techInfo) => (
          <TechnologyCard className="techCard"
            key={techInfo.firebaseKey}
            firebaseKey={techInfo.firebaseKey}
            techName={techInfo.techName}
            techImage={techInfo.techImage}
            techURL={techInfo.techURL}
            setTechnologies={setTechnologies}
            admin={admin}
          />
        ))}
      </div>
    </div>
  );
}

Technologies.propTypes = {
  technologies: PropTypes.array,
  setTechnologies: PropTypes.func,
  error: PropTypes.instanceOf(Error),
  admin: PropTypes.any
};

export default Technologies;
