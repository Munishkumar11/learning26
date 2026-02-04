import React from 'react'

const MapDemo6 = () => {

  const students = [
    { id: 1, name: "Munish", city: "JU", state: "J&K", district: "Kathua", favouritegame: "Cricket" },
    { id: 2, name: "Vishal", city: "Anand", state: "Delhi", district: "Jammu", favouritegame: "Cricket" },
    { id: 3, name: "Pranav", city: "MVI", state: "Punjab", district: "Samba", favouritegame: "Cricket" },
    { id: 4, name: "Pankaj", city: "WKR", state: "Haryana", district: "Reasi", favouritegame: "Cricket" },
    { id: 5, name: "Santosh", city: "HMMT", state: "Gujarat", district: "Katra", favouritegame: "Cricket" },
    { id: 6, name: "Arun", city: "ADI", state: "Rajasthan", district: "Ramkot", favouritegame: "Cricket" }
  ]

  return (
    <div>
      <h1>MAP DEMO 1</h1>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>City</th>
            <th>State</th>
            <th>District</th>
            <th>Favourite Game</th>
          </tr>
        </thead>

        <tbody>
          {
            students.map((st) => (
              <tr key={st.id}>
                <td>{st.id}</td>
                <td>{st.name}</td>
                <td>{st.city}</td>
                <td>{st.state}</td>
                <td>{st.district}</td>
                <td>{st.favouritegame}</td>
              </tr>
            ))
          }
        </tbody>
      </table>
    </div>
  )
}

export default MapDemo6
