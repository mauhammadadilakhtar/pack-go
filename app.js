var pakcities =[
    {
        city:"Islamabad",
        place :"Faisal Masjid",
        price:3500,
        image :"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRs3kTxI4SNEJF7kskngCCrUyLwxwz29b8ZQ9G60vDhKa84WNs5wFU-YtE&s=10"
    },
     {
        city:"Islamabad",
        place :"Daman-e-Koh",
        price:4000,
        image :"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcReDMAOB2Fz9yRGFapvfO6X7CMH-SdxP0eVrg&s"
    },
    {
        city:"Islamabad",
        place :"Lok Viras",
        price:3500,
        image :"https://chakorventures.com/wp-content/uploads/2025/11/IMG_0819-1024x682.jpg"
    },
    {
        city:"Lahore",
        place :"Minar-e-Pakistan",
        price:5000,
        image :"https://miro.medium.com/1*YrCGKVyMvgu2dKURZeaBEw.jpeg"
    },
    {
        city:"Lahore",
        place :"Badshahi Masjid",
        price:5500,
        image :"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS2dELNtC3LiKsOmLsrHF5SR7Zhg_OklxuDWA&s"
    },
    {
        city:"Muree",
        place :"Mall Road",
        price:4500,
        image :"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQu9i9C_zaEhU6YE5bYrmht8wIkYBbs2Ei2hg&s"
    },
    {
        city:"Muree",
        place :"Pindi Point",
        price:7500,
        image :"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQaHkvQ_oWZ6P1nHlJ-tTO4Yj9DsjnrSA3lew&s"
    },
    {
        city:"Muree",
        place :"Kashmir Point",
        price:6000,
        image :"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSrwndYvdQQ8p8rJLlvZcI1JGpsV5X_nLRmsw&s"
    },
    {
        city:"Hunza",
        place :"Eagl's Nest",
        price:35000,
        image :"https://porterpakistan.com/uploads/2023/05/Eaglenest-Hunza-(13).jpg"
    },
    {
        city:"Hunza",
        place :"Mahodand Lake",
        price:15000,
        image :"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRWjCmbVnNzGgnKYvpIeV3Nb9aYxMYSmT5o3A&s"
    },
    {
        city:"Skardu",
        place :"Shangrila Resort",
        price:8000,
        image :"https://shangrilaresorts.com.pk/storage/2020/11/PHOTO-2020-08-29-14-56-32-1024x768.jpg"
    },
]

var show = document.getElementById("showData");

function showData(city) {
    show.innerHTML = "";
    
    for (var i = 0; i < pakcities.length; i++) {
        
        if (pakcities[i].city == city || city == "All") {
            
            var maindiv = document.createElement("div");

            var image = document.createElement("img");
            image.setAttribute("src", pakcities[i].image);
           
            
            var h1 = document.createElement("h1");
            var text1 = document.createTextNode(pakcities[i].city);
            h1.appendChild(text1);
            
            var b = document.createElement("b");
            var text2 = document.createTextNode(pakcities[i].place);
            b.appendChild(text2);
            
            var br = document.createElement("br");
            
            var b2 = document.createElement("b");
            var text3 = document.createTextNode("Rs:"+pakcities[i].price);
            b2.appendChild(text3);

       
            maindiv.appendChild(image);
            maindiv.appendChild(h1);
            maindiv.appendChild(b);
            maindiv.appendChild(br);
            maindiv.appendChild(b2);
            
            show.appendChild(maindiv);
            
        }
    }
}
showData("All")



var citiesnames=["All","Islamabad","Lahore","Hunza","Muree","Skardu"]
var btns=document.getElementById("btns")
for(var i=0;i<citiesnames.length;i++){
    console.log(citiesnames[i])
    var btn=document.createElement("button")
    btn.innerText=citiesnames[i]
    btn.classList.add("myBtn");
  
    btn.style.width="150px"
btn.style.margin="3px"
btn.style.height="50px"
btn.style.backgroundColor="black"
btn.style.fontFamily="times new roman"
btn.style.fontSize="20px"
btn.style.color="white"
btn.style.border="white solid 2px"
    
    
    
     btn.setAttribute("onclick", `showData('${citiesnames[i]}')`);
    btns.appendChild(btn)}


