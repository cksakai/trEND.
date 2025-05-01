document.addEventListener("keydown", async (event) => {
    if (event.key === "Enter") {
        // Optionally, check if a specific input or element is focused, if needed
        document.getElementById("processArticle").click(); // Trigger the button click
    }
});

document.getElementById("processArticle").addEventListener("click", async () => {
    const articleUrl = document.getElementById("articleUrl").value;
    console.log("Sending URL to backend:", articleUrl);

    if (articleUrl) {
        // Show loading
        document.getElementById("loading").style.display = "block";

        try {
            const response = await fetch('https://api.trendsustainability.org/evaluate', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ url: articleUrl })
            });

            // Log the status and response to check what we receive
            console.log('Response Status:', response.status);
            console.log('Response OK:', response.ok);

            if (!response.ok) {
                throw new Error('Failed to fetch data from backend');
            }

            const data = await response.json();
            console.log("Data from backend:", data); // Log the response data

            // Hide loading
            document.getElementById("loading").style.display = "none";

            // Extract item name and sustainability score from backend response
            const itemName = data.itemName;  // Store item name
            const sustainabilityScore = data.score;  // Store sustainability score (as an integer)

            console.log("Item Name:", itemName);  // Log the item name
            console.log("Sustainability Score:", sustainabilityScore);  // Log the sustainability score

            // Show the popup with the sustainability score
            showPopup(itemName, sustainabilityScore);

        } catch (error) {
            console.error('Error:', error.message); // Log any error
            // Hide loading and show error
            document.getElementById("loading").style.display = "none";
            alert("Error fetching data, please try again.");
        }
    } else {
        alert('Please provide a valid URL.');
    }
});

// Function to show the popup with the score and item name
function showPopup(itemName, sustainabilityScore) {
    // Get the popup and message elements
    const popup = document.getElementById("customPopup");
    const itemNameElement = document.getElementById("popupItemName");
    const scoreElement = document.getElementById("popupMessage");
    const scoreBar = document.getElementById("scoreBar");

    // Set the item name in small font at the top
    itemNameElement.innerHTML = itemName;

    // Set the score in large font in the middle and add the percentage symbol
    scoreElement.innerHTML = `${sustainabilityScore}%`; // Append the % symbol to the score

    // Set the score color bar based on the score value (0 to 100)
    const scorePercentage = sustainabilityScore; // Directly use the score as a percentage
    scoreBar.style.width = `${scorePercentage}%`;
    scoreBar.style.backgroundColor = getScoreColor(sustainabilityScore);

    // Display the popup
    popup.style.display = "block";
}
function closePopup() {
    // Get the popup element
    const popup = document.getElementById("customPopup");

    // Hide the popup
    popup.style.display = "none";
}


// Function to get color based on the sustainability score using scoreColors map
function getScoreColor(score) {
    const scoreColors = new Map([
        [0, '#ccc'], [1, '#f44336'], [2, '#f44336'], [3, '#e57373'], [4, '#ef5350'],
        [5, '#ff7043'], [6, '#ff9800'], [7, '#ffb74d'], [8, '#ffca28'], [9, '#ffd54f'],
        [10, '#fff176'], [11, '#dce775'], [12, '#aed581'], [13, '#9ccc65'], [14, '#8bc34a'],
        [15, '#7cb342'], [16, '#66bb6a'], [17, '#4caf50'], [18, '#43a047'], [19, '#388e3c'],
        [20, '#2e7d32']
    ]);

    // Map the score (0-100) to a value between 0 and 20
    const mappedScore = Math.min(Math.floor(score / 5), 20);  // Ensure the score is between 0 and 20

    return scoreColors.get(mappedScore);
}
