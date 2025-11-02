// Handle form submission
function handleSubmit(e) {
    e.preventDefault();
    
    // Collect all user information
    const userData = {
        fullName: document.getElementById('fullName').value,
        age: document.getElementById('age').value,
        gender: document.getElementById('gender').value,
        height: document.getElementById('height').value,
        weight: document.getElementById('weight').value,
        goal: document.querySelector('input[name="goal"]:checked').value,
        targetWeight: document.getElementById('targetWeight').value,
        additionalGoals: document.getElementById('additionalGoals').value
    };
    
    // Calculate BMI
    const heightInMeters = userData.height / 100;
    const bmi = (userData.weight / (heightInMeters * heightInMeters)).toFixed(1);
    userData.bmi = bmi;
    
    // Store user data (in real app, send to backend)
    console.log('User Data:', userData);
    
    // Show success message and redirect to dashboard
    alert(`Welcome ${userData.fullName}! Your profile has been created successfully.\n\nYour BMI: ${bmi}\nGoal: ${formatGoal(userData.goal)}\n\nRedirecting to your dashboard...`);
    
    // Redirect to dashboard with user data
    setTimeout(() => {
        window.location.href = `fitnessplan.html?name=${encodeURIComponent(userData.fullName)}&goal=${userData.goal}&bmi=${bmi}&target=${userData.targetWeight}`;
    }, 2000);
}

// Format goal text for display
function formatGoal(goal) {
    const goalMap = {
        'weight-loss': 'Weight Loss',
        'muscle-gain': 'Muscle Gain',
        'stay-fit': 'Stay Fit',
        'endurance': 'Build Endurance',
        'flexibility': 'Flexibility',
        'general-health': 'General Health'
    };
    return goalMap[goal] || goal;
}

// Auto-fill form for testing (remove in production)
function fillSampleData() {
    document.getElementById('fullName').value = 'John Doe';
    document.getElementById('age').value = '25';
    document.getElementById('gender').value = 'male';
    document.getElementById('height').value = '175';
    document.getElementById('weight').value = '75';
    document.getElementById('targetWeight').value = '70';
    document.querySelector('input[value="weight-loss"]').checked = true;
}

// Uncomment the line below to auto-fill form for testing
// fillSampleData();