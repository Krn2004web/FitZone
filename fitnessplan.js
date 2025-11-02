// Exercise plans based on goals
const exercisePlans = {
    'weight-loss': [
        {
            name: 'Cardio - Running/Jogging',
            description: 'Burn calories and improve cardiovascular health',
            duration: '30-45 minutes',
            sets: '5 days a week'
        },
        {
            name: 'HIIT Training',
            description: 'High-intensity intervals for maximum fat burn',
            duration: '20-30 minutes',
            sets: '3-4 days a week'
        },
        {
            name: 'Jumping Jacks',
            description: 'Full body cardio exercise',
            duration: '3 sets of 30 reps',
            sets: 'Daily'
        },
        {
            name: 'Cycling',
            description: 'Low-impact cardio for fat loss',
            duration: '45-60 minutes',
            sets: '4-5 days a week'
        }
    ],
    'muscle-gain': [
        {
            name: 'Push-ups',
            description: 'Build chest, shoulders, and triceps',
            duration: '4 sets of 12-15 reps',
            sets: '3-4 days a week'
        },
        {
            name: 'Pull-ups',
            description: 'Strengthen back and biceps',
            duration: '3 sets of 8-10 reps',
            sets: '3 days a week'
        },
        {
            name: 'Squats',
            description: 'Build leg muscles and core strength',
            duration: '4 sets of 12-15 reps',
            sets: '3-4 days a week'
        },
        {
            name: 'Deadlifts',
            description: 'Full body strength building',
            duration: '3 sets of 8-10 reps',
            sets: '2-3 days a week'
        }
    ],
    'stay-fit': [
        {
            name: 'Brisk Walking',
            description: 'Maintain overall fitness',
            duration: '30-40 minutes',
            sets: 'Daily'
        },
        {
            name: 'Bodyweight Circuit',
            description: 'Mix of cardio and strength',
            duration: '20-30 minutes',
            sets: '4-5 days a week'
        },
        {
            name: 'Yoga',
            description: 'Flexibility and mental wellness',
            duration: '30-45 minutes',
            sets: '3-4 days a week'
        },
        {
            name: 'Swimming',
            description: 'Full body low-impact exercise',
            duration: '30-45 minutes',
            sets: '2-3 days a week'
        }
    ],
    'endurance': [
        {
            name: 'Long Distance Running',
            description: 'Build stamina and endurance',
            duration: '45-60 minutes',
            sets: '4-5 days a week'
        },
        {
            name: 'Cycling',
            description: 'Cardiovascular endurance',
            duration: '60-90 minutes',
            sets: '3-4 days a week'
        },
        {
            name: 'Stairs Climbing',
            description: 'Leg endurance and cardio',
            duration: '20-30 minutes',
            sets: '4 days a week'
        },
        {
            name: 'Rowing',
            description: 'Full body endurance training',
            duration: '30-45 minutes',
            sets: '3 days a week'
        }
    ],
    'flexibility': [
        {
            name: 'Yoga Sessions',
            description: 'Improve flexibility and balance',
            duration: '45-60 minutes',
            sets: '5-6 days a week'
        },
        {
            name: 'Dynamic Stretching',
            description: 'Warm-up and flexibility',
            duration: '15-20 minutes',
            sets: 'Daily'
        },
        {
            name: 'Pilates',
            description: 'Core strength and flexibility',
            duration: '30-45 minutes',
            sets: '3-4 days a week'
        },
        {
            name: 'Static Stretching',
            description: 'Post-workout flexibility',
            duration: '10-15 minutes',
            sets: 'Daily'
        }
    ],
    'general-health': [
        {
            name: 'Walking',
            description: 'Basic cardiovascular health',
            duration: '30 minutes',
            sets: 'Daily'
        },
        {
            name: 'Light Yoga',
            description: 'Stress relief and flexibility',
            duration: '20-30 minutes',
            sets: '4-5 days a week'
        },
        {
            name: 'Basic Exercises',
            description: 'Mix of cardio and strength',
            duration: '20-30 minutes',
            sets: '3-4 days a week'
        },
        {
            name: 'Meditation',
            description: 'Mental health and wellness',
            duration: '10-15 minutes',
            sets: 'Daily'
        }
    ]
};

// Indian diet plans based on goals
const dietPlans = {
    'weight-loss': [
        {
            meal: 'Early Morning (6-7 AM)',
            items: ['1 glass warm water with lemon', '2-3 soaked almonds']
        },
        {
            meal: 'Breakfast (8-9 AM)',
            items: ['2 multigrain roti with vegetable sabzi', 'OR 1 bowl poha/upma', '1 cup green tea']
        },
        {
            meal: 'Mid-Morning (11 AM)',
            items: ['1 fruit (apple/papaya)', 'OR 1 bowl sprouts']
        },
        {
            meal: 'Lunch (1-2 PM)',
            items: ['2 roti (no oil)', '1 bowl dal', '1 bowl vegetable curry', 'Salad (cucumber, tomato, carrot)']
        },
        {
            meal: 'Evening (4-5 PM)',
            items: ['1 cup green tea', '4-5 roasted makhana', 'OR 1 small bowl bhel']
        },
        {
            meal: 'Dinner (7-8 PM)',
            items: ['1 roti', '1 bowl dal or paneer curry', 'Vegetable soup', 'Salad']
        }
    ],
    'muscle-gain': [
        {
            meal: 'Early Morning (6-7 AM)',
            items: ['1 glass milk with protein powder', '4-5 soaked almonds']
        },
        {
            meal: 'Breakfast (8-9 AM)',
            items: ['3-4 egg whites', '3 roti with paneer bhurji', '1 banana', '1 glass milk']
        },
        {
            meal: 'Mid-Morning (11 AM)',
            items: ['1 bowl sprouts', '1 fruit', 'Handful of nuts']
        },
        {
            meal: 'Lunch (1-2 PM)',
            items: ['3 roti', '1 bowl rice', '1 bowl dal', 'Chicken/paneer curry', 'Curd', 'Salad']
        },
        {
            meal: 'Evening (4-5 PM)',
            items: ['Protein shake', '2 boiled eggs', 'OR peanut butter sandwich']
        },
        {
            meal: 'Dinner (7-8 PM)',
            items: ['2-3 roti', 'Fish/chicken/soya chunks', '1 bowl dal', 'Vegetables', 'Curd']
        }
    ],
    'stay-fit': [
        {
            meal: 'Breakfast (8-9 AM)',
            items: ['2 roti with sabzi', 'OR dosa/idli with sambar', '1 glass milk', '1 fruit']
        },
        {
            meal: 'Mid-Morning (11 AM)',
            items: ['1 fruit or nuts', 'Green tea']
        },
        {
            meal: 'Lunch (1-2 PM)',
            items: ['2 roti', '1 bowl rice', '1 bowl dal', 'Vegetable curry', 'Curd', 'Salad']
        },
        {
            meal: 'Evening (4-5 PM)',
            items: ['Tea with 2 biscuits', 'OR 1 bowl chana chaat']
        },
        {
            meal: 'Dinner (7-8 PM)',
            items: ['2 roti', 'Vegetable curry', 'Dal', 'Salad']
        }
    ],
    'endurance': [
        {
            meal: 'Early Morning (6 AM)',
            items: ['1 banana', '2-3 dates', 'Water']
        },
        {
            meal: 'Breakfast (8-9 AM)',
            items: ['3 roti with sabzi', 'Oats porridge', '1 glass milk', '1 fruit']
        },
        {
            meal: 'Mid-Morning (11 AM)',
            items: ['Energy bar', 'Banana', 'Coconut water']
        },
        {
            meal: 'Lunch (1-2 PM)',
            items: ['3 roti', '1 bowl rice', 'Dal', 'Chicken/fish', 'Vegetables', 'Curd']
        },
        {
            meal: 'Evening (4-5 PM)',
            items: ['Fruit smoothie', 'Handful of dry fruits']
        },
        {
            meal: 'Dinner (7-8 PM)',
            items: ['2-3 roti', 'Dal', 'Vegetables', 'Salad']
        }
    ],
    'flexibility': [
        {
            meal: 'Breakfast (7-8 AM)',
            items: ['2 roti with sabzi', 'OR poha', '1 glass milk', 'Fresh fruits']
        },
        {
            meal: 'Mid-Morning (10-11 AM)',
            items: ['Green tea', 'Nuts and seeds']
        },
        {
            meal: 'Lunch (1-2 PM)',
            items: ['2 roti', 'Dal', 'Vegetable curry', 'Salad', 'Buttermilk']
        },
        {
            meal: 'Evening (4-5 PM)',
            items: ['Herbal tea', 'Light snack (dhokla/idli)']
        },
        {
            meal: 'Dinner (7-8 PM)',
            items: ['Soup', '2 roti', 'Light curry', 'Salad']
        }
    ],
    'general-health': [
        {
            meal: 'Breakfast (8-9 AM)',
            items: ['2 roti/paratha with sabzi', '1 glass milk', '1 fruit']
        },
        {
            meal: 'Mid-Morning (11 AM)',
            items: ['Tea with snacks', 'OR fruits']
        },
        {
            meal: 'Lunch (1-2 PM)',
            items: ['2-3 roti', 'Rice', 'Dal', 'Sabzi', 'Curd', 'Salad']
        },
        {
            meal: 'Evening (5 PM)',
            items: ['Tea', 'Biscuits or namkeen']
        },
        {
            meal: 'Dinner (8-9 PM)',
            items: ['2 roti', 'Dal', 'Sabzi', 'Salad']
        }
    ]
};

// Load user data and display content
window.onload = function() {
    // Get user data from localStorage
    const userData = JSON.parse(localStorage.getItem('userData') || '{}');
    const userGoal = userData.goal || 'weight-loss';
    const userName = userData.fullName || 'Champion';
    const bmi = userData.bmi || '22.5';
    const targetWeight = userData.targetWeight || '70';
    const weight = userData.weight || '75';
    
    // Calculate recommended calories based on goal
    let calories = 2000;
    if (userGoal === 'weight-loss') calories = 1800;
    if (userGoal === 'muscle-gain') calories = 2500;
    
    document.getElementById('userName').textContent = userName;
    document.getElementById('userGoal').textContent = formatGoal(userGoal);
    document.getElementById('bmiValue').textContent = bmi;
    document.getElementById('targetValue').textContent = targetWeight ? `${targetWeight} kg` : `${weight} kg`;
    document.getElementById('caloriesValue').textContent = `${calories} kcal`;
    
    loadExercises(userGoal);
    loadDietPlan(userGoal);
};

// Load exercises based on goal
function loadExercises(goal) {
    const exercises = exercisePlans[goal] || exercisePlans['stay-fit'];
    const container = document.getElementById('exerciseCards');
    
    container.innerHTML = exercises.map(exercise => `
        <div class="exercise-card">
            <h3>${exercise.name}</h3>
            <p>${exercise.description}</p>
            <p><strong>Duration:</strong> ${exercise.duration}</p>
            <p class="sets"><strong>Frequency:</strong> ${exercise.sets}</p>
        </div>
    `).join('');
}

// Load diet plan based on goal
function loadDietPlan(goal) {
    const diet = dietPlans[goal] || dietPlans['stay-fit'];
    const container = document.getElementById('dietPlan');
    
    container.innerHTML = diet.map(meal => `
        <div class="meal-card">
            <h3>🍽️ ${meal.meal}</h3>
            <ul>
                ${meal.items.map(item => `<li>${item}</li>`).join('')}
            </ul>
        </div>
    `).join('');
}

// Format goal text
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

// Show membership modal
function showMembership() {
    document.getElementById('membershipModal').classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Close membership modal
function closeMembership() {
    document.getElementById('membershipModal').classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Handle plan selection
function selectPlan(planType, price) {
    alert(`You selected the ${formatPlanName(planType)} plan!\n\nPrice: ₹${price}/month\n\nIn a real application, this would redirect to payment gateway.`);
    closeMembership();
}

// Format plan names
function formatPlanName(plan) {
    const planMap = {
        'tracker': 'Progress Tracker',
        'nutrition': 'Nutrition Plus',
        'premium': 'Premium Fitness',
        'ultimate': 'Ultimate Champion'
    };
    return planMap[plan] || plan;
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('membershipModal');
    if (event.target === modal) {
        closeMembership();
    }
}