const showColleges = async () => {
    const country = document.querySelector("#countrySelect").value;

    try {
        const response = await fetch(`http://universities.hipolabs.com/search?country=${country}`);

        if (!response.ok) {
            throw new Error(`Request mislukt met status ${response.status}`);
        }

        const colleges = await response.json();
        document.querySelector("#collegesHeading").textContent = `Universiteiten in ${country}:`;

        const collegesList = document.querySelector("#collegesList");
        collegesList.textContent = "";

        for (const college of colleges) {
            const listItem = document.createElement("li");
            listItem.textContent = college.name;
            collegesList.appendChild(listItem);
        }
    } catch (error) {
        console.error(`Er ging iets mis: ${error.message}`);
    }
};

document.querySelector("#showCollegesButton").addEventListener("click", showColleges);
