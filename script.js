
let workouts = JSON.parse(localStorage.getItem("workouts")) || [];

const button = document.getElementById("addBtn");
const list = document.getElementById("workoutList");

// Reusable Function
function displayWorkout(workout) {

    const item = document.createElement("li");

    item.textContent = workout.exercise + " - " +
        workout.weight + " kg - " +
        workout.sets + " sets - " +
        workout.reps + " reps";

    // Delete Button
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";

    deleteBtn.addEventListener("click", function() {

        workouts = workouts.filter(function(w) {
            return w !== workout;
        });

        localStorage.setItem("workouts", JSON.stringify(workouts));

        item.remove();
        item.remove();
        updateStats();
    });

    item.appendChild(deleteBtn);
    const editBtn = document.createElement("button");

editBtn.textContent = "Edit";

editBtn.addEventListener("click", function() {

    const newWeight = prompt("Enter new weight:", workout.weight);

    if (newWeight === null || newWeight.trim() === "" ||
        !Number.isFinite(Number(newWeight)) || Number(newWeight) < 0) {
        return;
    }

    workout.weight = newWeight;

    localStorage.setItem("workouts", JSON.stringify(workouts));

    list.innerHTML = "";

    workouts.forEach(function(w) {
        displayWorkout(w);
    });
      updateStats();

});

item.appendChild(editBtn);

    list.appendChild(item);
}

// Add Workout
button.addEventListener("click", function() {

    const exercise = document.getElementById("exercise").value;
    const weight = document.getElementById("weight").value;
    const sets = document.getElementById("sets").value;
    const reps = document.getElementById("reps").value;

    // Data Validation
    if (exercise.trim() === "" || weight === "" || sets === "" || reps === "") {
        alert("Please fill all fields!");
        return;
    }

    const workout = {
        exercise: exercise,
        weight: weight,
        sets: sets,
        reps: reps
    };

    workouts.push(workout);

    localStorage.setItem("workouts", JSON.stringify(workouts));

    displayWorkout(workout);
    updateStats();


    // Clear Inputs
    document.getElementById("exercise").value = "";
    document.getElementById("weight").value = "";
    document.getElementById("sets").value = "";
    document.getElementById("reps").value = "";
});

// Load Saved Workouts
workouts.forEach(function(workout) {
    displayWorkout(workout);
});
function updateStats() {

    let totalSets = 0;
    let totalVolume = 0;

    workouts.forEach(function(workout) {

        totalSets += Number(workout.sets);

        totalVolume += Number(workout.weight) *
                       Number(workout.sets) *
                       Number(workout.reps);
    });

    document.getElementById("totalExercises").textContent = workouts.length;

    document.getElementById("totalSets").textContent = totalSets;

    document.getElementById("totalVolume").textContent = totalVolume;
}

updateStats();