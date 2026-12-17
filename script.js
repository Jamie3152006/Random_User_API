// fetch("https://randomuser.me/api/?results=10")
// .then(response => response.json()) //. chains the methods together
// .then(data => {                    //if there is multiple lines in a function, use {}

//     // console.log(data.results);
//     // const people = data.results; //store javaScript ppl in a variable
//     // const names = people.map(person => `${person.name.first} ${person.name.last}`) // is equal to " " + person.firstName + " " + person.lastName + " "
//     // console.log(names);

//     // const over30 = people.filter(person => person.dob.age > 30);
//     // console.log(over30);

//     const html = data.results
//         .filter(person => person.dob.age >= 30)
//         .map(person => `
//             <div class="profile-card">
//             <img src="${person.picture.medium}" alt="${person.name.first}">
//             <h3>${person.name.first} ${person.name.last}</h3>
//             <p>${person.location.city}, ${person.location.country}</p>
//             </div>
//         `)
//         .join(""); // combine array of strings into one string

//         document.getElementById("people-list").innerHTML = html;
// });

fetch("https://randomuser.me/api/?results=9")
  .then((response) => response.json())
  .then((data) => {
    const people = data.results;
    console.log(people);

    const html = data.results
      .map(
        (person) => `
                <div class="profile">
                    <img src="${person.picture.medium}" alt="${person.name.first}" class="picture">
                    <h3 class="name">${person.name.first}, ${person.name.last}</h3>
                    <p class="number">${person.phone}</p>
                    <p class="register">Date Registered: ${person.registered.date}</p>
                    <p class="register-age">Age ${person.dob.age}</p>
                </div>
           `,
      )
      .join("");

    document.getElementById("people-list").innerHTML = html;
  });
