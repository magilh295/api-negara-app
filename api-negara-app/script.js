function getCountry(){

let country = document.getElementById("country").value;

fetch(`https://restcountries.com/v3.1/name/${country}`)
.then(response => response.json())
.then(data => {

let negara = data[0];

document.getElementById("result").innerHTML = `
<h2>${negara.name.common}</h2>
<p>Ibu Kota: ${negara.capital}</p>
<p>Populasi: ${negara.population}</p>
<img src="${negara.flags.png}" width="150">
`;

})

}