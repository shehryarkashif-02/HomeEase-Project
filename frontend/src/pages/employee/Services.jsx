import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Services = () => {
  const { user, token } = useAuth();  // Access user and token from AuthContext
  const navigate = useNavigate();
  const [services, setServices] = useState([]); // Initialize services as an empty array
  const [newService, setNewService] = useState({
    serviceType: [],  // This will hold the selected service types (array for multiple services)
    expertOptions: {}  // Object to hold selected options for each service
  });
  const [loading, setLoading] = useState(false);

  // Predefined services offered by the platform
  const platformServices = [
    { id: 1, name: 'Maid' },
    { id: 2, name: 'Chef' },
    { id: 3, name: 'Security Guard' },
    { id: 4, name: 'Driver' }
  ];

  // Predefined options for each service
  const maidTasks = ['Dusting', 'Laundry', 'Window Cleaning', 'Bathroom Cleaning', 'Kitchen Cleaning'];
  const chefCuisines = ['Italian', 'Chinese', 'Indian', 'Mexican', 'Continental', 'French'];
  const securityExperiences = ['1-3 years', '3-5 years', '5+ years'];
  const driverVehicles = ['Sedan', 'SUV', 'Van', 'Truck', 'Motorbike'];

  useEffect(() => {
    if (!token) {
      navigate("/");  // Redirect to login if no token
      return;
    }

    const fetchServices = async () => {
      try {
        setLoading(true);
        const response = await axios.get('/api/me/services', {
          headers: { Authorization: `Bearer ${token}` }
        });

        // Ensure response is an array
        if (Array.isArray(response.data)) {
          setServices(response.data);
        } else {
          setServices([]);  // If not an array, set services to an empty array
        }
      } catch (error) {
        console.error("Error fetching services:", error);
        setServices([]);  // Handle the error gracefully
      } finally {
        setLoading(false);
      }
    };

    fetchServices();
  }, [token, navigate]);

  const handleServiceSelection = (e) => {
    const { value } = e.target;
    const updatedServiceTypes = [...newService.serviceType];

    if (newService.serviceType.includes(value)) {
      // If service is already selected, remove it
      setNewService(prevState => ({
        ...prevState,
        serviceType: prevState.serviceType.filter(service => service !== value),
        expertOptions: { ...prevState.expertOptions, [value]: [] } // Reset the options for removed service
      }));
    } else {
      // Add new service
      updatedServiceTypes.push(value);
      setNewService(prevState => ({
        ...prevState,
        serviceType: updatedServiceTypes,
        expertOptions: { ...prevState.expertOptions, [value]: [] } // Initialize options for new service
      }));
    }
  };

  const handleOptionSelection = (e, service) => {
    const { value } = e.target;
    const updatedOptions = { ...newService.expertOptions };

    if (updatedOptions[service].includes(value)) {
      updatedOptions[service] = updatedOptions[service].filter(option => option !== value);
    } else {
      updatedOptions[service].push(value);
    }

    setNewService(prevState => ({
      ...prevState,
      expertOptions: updatedOptions
    }));
  };

  const handleRemoveService = (service) => {
    setNewService(prevState => ({
      ...prevState,
      serviceType: prevState.serviceType.filter(s => s !== service),
      expertOptions: { ...prevState.expertOptions, [service]: [] }
    }));
  };

  // Function to handle saving the services
  const handleSaveServices = async () => {
    try {
      const response = await axios.post('http://localhost:5000/api/me/save-services', newService, {
        headers: { Authorization: `Bearer ${token}` }
      });
      alert("Services saved successfully!");
      navigate("/employee/profile");  // Redirect after saving
    } catch (error) {
      console.error("Error saving services:", error);
      alert("Error saving services. Please try again.");
    }
  };

  const renderDynamicFields = (serviceType) => {
    switch (serviceType) {
      case 'Maid':
        return (
          <div>
            <label>Tasks:</label>
            {maidTasks.map((task) => (
              <div key={task}>
                <input
                  type="checkbox"
                  value={task}
                  checked={newService.expertOptions['Maid']?.includes(task)}
                  onChange={(e) => handleOptionSelection(e, 'Maid')}
                />
                {task}
              </div>
            ))}
          </div>
        );
      case 'Chef':
        return (
          <div>
            <label>Cuisines:</label>
            {chefCuisines.map((cuisine) => (
              <div key={cuisine}>
                <input
                  type="checkbox"
                  value={cuisine}
                  checked={newService.expertOptions['Chef']?.includes(cuisine)}
                  onChange={(e) => handleOptionSelection(e, 'Chef')}
                />
                {cuisine}
              </div>
            ))}
          </div>
        );
      case 'Security Guard':
        return (
          <div>
            <label>Experience Levels:</label>
            {securityExperiences.map((experience) => (
              <div key={experience}>
                <input
                  type="checkbox"
                  value={experience}
                  checked={newService.expertOptions['Security Guard']?.includes(experience)}
                  onChange={(e) => handleOptionSelection(e, 'Security Guard')}
                />
                {experience}
              </div>
            ))}
          </div>
        );
      case 'Driver':
        return (
          <div>
            <label>Vehicle Types:</label>
            {driverVehicles.map((vehicle) => (
              <div key={vehicle}>
                <input
                  type="checkbox"
                  value={vehicle}
                  checked={newService.expertOptions['Driver']?.includes(vehicle)}
                  onChange={(e) => handleOptionSelection(e, 'Driver')}
                />
                {vehicle}
              </div>
            ))}
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="services-container">
      <h2>Services You Offer</h2>
      <div className="services-list">
        {loading ? (
          <p>Loading services...</p>
        ) : (
          services.length > 0 ? (
            services.map((service) => (
              <div key={service.id} className="service-card">
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <p>Hourly Rate: ${service.hourly_rate}</p>
                <button onClick={() => handleRemoveService(service.title)}>Remove Service</button>
              </div>
            ))
          ) : (
            <p>No services available</p>
          )
        )}
      </div>

      <h3>Add a New Service</h3>
      <form>
        <div>
          <label>Service Type:</label>
          <select
            multiple
            value={newService.serviceType}
            onChange={handleServiceSelection}
          >
            {platformServices.map((service) => (
              <option key={service.id} value={service.name}>
                {service.name}
              </option>
            ))}
          </select>
        </div>

        {/* Render the service-specific expansion fields */}
        {newService.serviceType.map(serviceType => renderDynamicFields(serviceType))}

        {/* Display selected services and their options */}
        <div>
          <h4>Selected Services and Options:</h4>
          {newService.serviceType.map(service => (
            <div key={service} className="selected-service">
              <span>{service}:</span>
              <ul>
                {(newService.expertOptions[service] || []).map((option, index) => (
                  <li key={index}>{option}</li>
                ))}
              </ul>
              <button type="button" onClick={() => handleRemoveService(service)}>Remove {service}</button>
            </div>
          ))}
        </div>

        <button type="button" onClick={handleSaveServices}>Save Services</button>
      </form>
    </div>
  );
};

export default Services;
