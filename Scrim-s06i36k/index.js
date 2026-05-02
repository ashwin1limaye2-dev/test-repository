import { playlistArr } from '/playlist.js'

/*
Challenge
1. Refactor the code below to use .map() 
   instead of the for loop.
   ⚠️ Don't worry about the commas for now.
*/

// object.map((//what im mapping over) =>{ // implicit return
    // what i want to do to each thing
//})

const myElements = playlistArr.map((songComponent)=>{
    return `
                <section class="card">
                    <div class="card-start">
                        <img src="/images/${songComponent.albumArt}">
                    </div>
                        <div class="card-mid">
                            <h4 class="card-title">${songComponent.title}</h4>
                            <p class="card-artist">${songComponent.artist}</p>
                        </div>
                    <div class="card-end">
                        <p class="card-menu">...</p>
                    </div>
                </section>
     `
 })
 
 
 document.getElementById('container').innerHTML = myElements


