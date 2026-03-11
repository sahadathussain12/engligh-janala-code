

const createElements = (arr)=>{
    const htmlElements = arr.map(el=> `<span class="btn">${el}</span>`)
   return (htmlElements.join(' '));
};

const manageSpinner = (status)=>{
  if(status=== true){
    document.getElementById("spinner").classList.remove("hidden")
    document.getElementById("word-container").classList.add("hidden")
  }
  else{
    document.getElementById("word-container").classList.remove("hidden")
    document.getElementById("spinner").classList.add("hidden")

  }
}



const loadLeasons = ()=> {
fetch('https://openapi.programming-hero.com/api/levels/all')
.then(res=>res.json())
.then(data=> displayLeason(data.data))
}

const removeActive = ()=>{
  const lessonButton = document.querySelectorAll(".lesson-btn")
  // console.log(lessonButton);
  lessonButton.forEach((btn)=>btn.classList.remove("active"))
}

const loadLevelWord = (id) => {
   manageSpinner(true)
   
    const url = `https://openapi.programming-hero.com/api/level/${id}`

    fetch(url)
    .then(res => res.json())
    .then((data) => {
      removeActive()
      const clickBtn = document.getElementById(`leason-btn-${id}`)
      console.log(clickBtn)
      clickBtn.classList.add("active")
      displayleasonWord(data.data)
    })
}
const loadWordDeteall = async(id)=>{
  const url = `https://openapi.programming-hero.com/api/word/${id}`
  console.log(url);
  const res = await fetch(url)
  const details = await res.json();
  displaywordDeteall(details.data);
  
}

// {
//     "word": "Eager",
//     "meaning": "আগ্রহী",
//     "pronunciation": "ইগার",
//     "level": 1,
//     "sentence": "The kids were eager to open their gifts.",
//     "points": 1,
//     "partsOfSpeech": "adjective",
//     "synonyms": [
//         "enthusiastic",
//         "excited",
//         "keen"
//     ],
//     "id": 5
// }
const displaywordDeteall = (word)=>{
  console.log(word);
  const deataillBox = document.getElementById('deatall-container')
  deataillBox.innerHTML = `<div class="">
      <h2 class="font-bold text-2xl">${word.word} (<i class="fa-solid fa-microphone-lines"></i> :${word.pronunciation})</h2>
    </div>
  <div class="">
      <h2 class="font-bold text-xl">Example</h2>
      <p>${word.sentence}</p>
    </div>
    <div class="">
      <h2 class="font-bold text-xl">Meaning</h2>
      <p>${word.meaning}</p>
    </div>
    <div class="">
      <h2 class="font-bold text-2xl">সমার্থক শব্দ গুলো</h2>
      <div class="">${createElements(word.synonyms)}</div>
     </div>`
   document.getElementById('my_modal_5').showModal();
}

const displayleasonWord = (words)=>{
    const wordContainer = document.getElementById('word-container')
    wordContainer.innerHTML = ''

    if(words.length == 0){
      wordContainer.innerHTML = `
     <div class="text-center col-span-full rounded-xl py-10 space-y-6 font-bangla">
      <img class="mx-auto" src="./assets/alert-error.png">
        <p class="text-xl font-medium text-gray-500">এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</p>
        <h2 class="font-bold text-4xl">নেক্সট Lesson এ যান</h2>
      </div>
      `
       manageSpinner(false)
      return;
    }
// {
//     "id": 86,
//     "level": 1,
//     "word": "Milk",
//     "meaning": "দুধ",
//     "pronunciation": "মিল্ক"
// }

    words.forEach(word=>{
        console.log(word);
        const card = document.createElement('div')
        card.innerHTML=`
        <div class="bg-white rounded-xl shadow-sm text-center p-15 space-y-5">
        <h2 class="font-bold text-2xl">${word.word ? word.word : 'শব্দ পাওয়া যায়নি' }</h2>
        <p class="font-semibold">${word.meaning? word.meaning : 'শব্দ পাওয়া যায়নি'}/${word.pronunciation ?word.pronunciation:' pronunciation পাওয়া যায়নি' }</p>
        <div class="font-madium font-2xl font-bangla">
          "আগ্রহী / ইগার"
        </div>
        <div class="flex justify-between items-center">
         <button onclick="loadWordDeteall(${word.id})" class="bg-[#1a91ff10] p-2 hover:bg-[#1a91ff] rounded-sm"><i class="fa-solid fa-circle-info"></i></button>
         <button class="bg-[#1a91ff10] p-2 hover:bg-[#1a91ff] rounded-sm"><i class="fa-solid fa-volume-high"></i></button>
        </div>
      </div>
        `
        wordContainer.append(card)
    })
     manageSpinner(false)
}
   


const displayLeason = (leasons)=>{


    // get the container & empty
  
    const lesonContainer = document.getElementById('label-container')
    lesonContainer.innerHTML = ''
   
    // get the every leasons


    for(let leason of leasons){
    //   creat Element 
      console.log(leason);


        const btnDib = document.createElement('div')
        btnDib.innerHTML= `
         <button id="leason-btn-${leason.level_no}"
          onclick="loadLevelWord (${leason.level_no})"  class="btn btn-outline btn-primary lesson-btn"> 
         <i class="fa-solid fa-book-open"></i></i>Lesson - ${leason.level_no}</button>



        `
        lesonContainer.append(btnDib)
    }
     
}
loadLeasons()


document.getElementById('btn-search').addEventListener('click', ()=>{
  removeActive()
  const input = document.getElementById('input-search')
  const searchValue = input.value.trim().toLowerCase()
  console.log(searchValue);

  fetch("https://openapi.programming-hero.com/api/words/all")
  .then((res)=> res.json())
  .then((data)=>{
    const allWorld = data.data
    console.log(allWorld);
    const filterWorld = allWorld.filter((word)=>word.word.toLowerCase().includes(searchValue))
    displayleasonWord(filterWorld);
  })
})