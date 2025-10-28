
document.addEventListener('DOMContentLoaded', () => {

  const userProfilesContainer = document.getElementById('userProfiles');


  fetch('userProfiles.json')
    .then(response => {
     
      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }
    
      return response.json();
    })
    .then(data => {
     
      data.userProfiles.forEach(user => {
      
        const userCard = document.createElement('div');
        userCard.className = 'user'; 

    
        userCard.innerHTML = `
          <h2>${user.firstName} ${user.lastName}</h2>
          <p><strong>Email:</strong> ${user.email}</p>
          <p><strong>Date of Birth:</strong> ${user.dateOfBirth}</p>
          <p><strong>Address:</strong> ${user.address.street}, ${user.address.city}, ${user.address.state} ${user.address.zipCode}</p>
          <p><strong>Preferences:</strong></p>
          <ul>
            <li>Theme: ${user.preferences.theme}</li>
            <li>Language: ${user.preferences.language}</li>
            <li>Notifications: ${user.preferences.notifications ? 'Enabled' : 'Disabled'}</li>
            <li>Newsletter: ${user.preferences.newsletterSubscription ? 'Subscribed' : 'Not subscribed'}</li>
          </ul>
        `;

     
        userProfilesContainer.appendChild(userCard);
      });
    })
    .catch(error => {
      console.error('Error fetching or parsing user data:', error);
      userProfilesContainer.innerHTML = '<p>Failed to load user profiles. Please try again later.</p>';
    });
});