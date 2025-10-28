document.addEventListener('DOMContentLoaded', () => {
    const profilesContainer = document.getElementById('profiles-container');

    // Fetch the JSON data
    fetch('./userProfiles.json') // Use relative path
        .then(response => {
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            return response.json();
        })
        .then(data => {
            const userProfiles = data.userProfiles;

            // Loop through each user profile and display it
            userProfiles.forEach(user => {
                const userProfileDiv = document.createElement('div');
                userProfileDiv.className = 'profile';

                // Construct the innerHTML for the profile
                userProfileDiv.innerHTML = `
                    <h2>${user.firstName} ${user.lastName}</h2>
                    <p><strong>Email:</strong> ${user.email}</p>
                    <p><strong>Date of Birth:</strong> ${user.dateOfBirth}</p>
                    <p><strong>Address:</strong> ${user.address.street}, ${user.address.city}, ${user.address.state}, ${user.address.zipCode}</p>
                    <p><strong>Preferences:</strong></p>
                    <ul>
                        <li>Theme: ${user.preferences.theme}</li>
                        <li>Language: ${user.preferences.language}</li>
                        <li>Notifications: ${user.preferences.notifications ? 'Enabled' : 'Disabled'}</li>
                        <li>Newsletter Subscription: ${user.preferences.newsletterSubscription ? 'Subscribed' : 'Not Subscribed'}</li>
                    </ul>
                `;

                // Append the user profile to the container
                profilesContainer.appendChild(userProfileDiv);
            });
        })
        .catch(error => {
            console.error('Error fetching the user profiles:', error);
        });
});