async function GetPosts() {
    let response = await fetch("https://dummyjson.com/posts?limit=0")
    let data = await response.json()
    let userResponse = await fetch("https://dummyjson.com/users?limit=208")
    let userData = await userResponse.json()
    console.log(userData.users);
    console.log(data.posts)
    let posts = document.getElementById("posts")
    for (let i = 0; i < data.posts.length; i++) {
        let user 
        for (let j = 0; j < userData.users.length; j++) {
            if (userData.users[j].id == data.posts[i].userId) {
                user = userData.users[j]
                break
            }
        }
        console.log(user)
        let shortBody = ""
        for (let k = 0; k < data.posts[i].body.length; k++) {
            if (k == 100) {
                break
            }
            shortBody += data.posts[i].body[k]
        }
        posts.innerHTML +=`
        <div class="card"> 
        <h2>${data.posts[i].title}</h2> 
        <p>Author: ${user.firstName} ${user.lastName}</p>
        <img src="${user.image}" width="50">
        <p>${shortBody}...</p> 
        <p>Likes: ${data.posts[i].reactions.likes}</p>
        <p>Views: ${data.posts[i].views}</p> 
        <p>Tags: ${data.posts[i].tags}</p>
        <a href="post.html?id=${data.posts[i].id}">View Details</a>
        </div>
        `
    }
    let featured = []
    for (let i = 0; i < data.posts.length; i++) {
        featured.push(data.posts[i])
    }
    for (let i = 0; i < featured.length; i++) {
        for (let j = i+1; j < featured.length; j++) {
            if (featured[i].reactions.likes < featured[j].reactions.likes) {
                let temp =featured[i]
                featured[i]=featured[j]
                featured[j]=temp
            }
        }
    }
    let topFive = []
    for (let i = 0; i < 5; i++) {
        topFive.push(featured[i])
    }
    let slider = document.getElementById("slider-content")
    let current = 0
    slider.innerHTML = `
    <h2>${topFive[current].title}</h2>
    <p>${topFive[current].body}</p>
    <p>Likes : ${topFive[current].reactions.likes}</p>
    `
    let next = document.getElementById("next")
    next.addEventListener("click", () => {
        current++
        if (current == topFive.length) {
            current = 0
        }
        slider.innerHTML = `
        <h2>${topFive[current].title}</h2>
        <p>${topFive[current].body}</p>
        <p>Likes : ${topFive[current].reactions.likes}</p>
        `
        for (let j = 0; j < 5; j++) {
            document.getElementById("dot" + j).className = "dot"
        }
        document.getElementById("dot" + current).className = "dot active"
    })
    let prev = document.getElementById("prev")
    prev.addEventListener("click", () => {
        current --
        if (current == -1) {
            current = topFive.length -1
        }
        slider.innerHTML =`
        <h2>${topFive[current].title}</h2>
        <p>${topFive[current].body}</p>
        <p>Likes : ${topFive[current].reactions.likes}</p>
        `
        for (let j = 0; j < 5; j++) {
            document.getElementById("dot" + j).className = "dot"
        }
        document.getElementById("dot" + current).className= "dot active"
    })
        for (let i = 0; i < 5; i++) {
        let dot = document.getElementById("dot" + i)
        dot.addEventListener("click", () => {
            current = i
            slider.innerHTML = `
            <h2>${topFive[current].title}</h2>
            <p>${topFive[current].body}</p>
            <p>Likes: ${topFive[current].reactions.likes}</p>
            `
            for (let j = 0; j < 5; j++) {
                document.getElementById("dot" + j).className = "dot"
            }
            dot.className = "dot active"
        })
        }
        let autoPlay = setInterval( () => {
            next.click()
        }, 3000 )
        slider.addEventListener("mouseenter" , () =>{
            clearInterval(autoPlay)
        })
        slider.addEventListener("mouseleave" , () =>{
            autoPlay = setInterval( () => {
                next.click()
            }, 3000)
        })
}
GetPosts()