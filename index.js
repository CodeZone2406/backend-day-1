// import express from "express"
require('dotenv').config()

const express = require('express')
const app = express()
const port = 3000

const gitHubData = {
    "login": "CodeZone2406",
    "id": 76254733,
    "node_id": "MDQ6VXNlcjc2MjU0NzMz",
    "avatar_url": "https://avatars.githubusercontent.com/u/76254733?v=4",
    "gravatar_id": "",
    "url": "https://api.github.com/users/CodeZone2406",
    "html_url": "https://github.com/CodeZone2406",
    "followers_url": "https://api.github.com/users/CodeZone2406/followers",
    "following_url": "https://api.github.com/users/CodeZone2406/following{/other_user}",
    "gists_url": "https://api.github.com/users/CodeZone2406/gists{/gist_id}",
    "starred_url": "https://api.github.com/users/CodeZone2406/starred{/owner}{/repo}",
    "subscriptions_url": "https://api.github.com/users/CodeZone2406/subscriptions",
    "organizations_url": "https://api.github.com/users/CodeZone2406/orgs",
    "repos_url": "https://api.github.com/users/CodeZone2406/repos",
    "events_url": "https://api.github.com/users/CodeZone2406/events{/privacy}",
    "received_events_url": "https://api.github.com/users/CodeZone2406/received_events",
    "type": "User",
    "user_view_type": "public",
    "site_admin": false,
    "name": "Code Zone",
    "company": null,
    "blog": "",
    "location": null,
    "email": null,
    "hireable": null,
    "bio": null,
    "twitter_username": null,
    "public_repos": 12,
    "public_gists": 0,
    "followers": 3,
    "following": 4,
    "created_at": "2020-12-19T14:14:01Z",
    "updated_at": "2025-12-09T15:04:19Z"
}

app.get('/', (req, res) => {
    res.send('Hello World!')
})

app.get('/twitter', (req, res) => {
    res.send('arbaaz9258')
})

app.get('/login', (req, res) => {
    res.send('<h1>login yourself</h1>')
})

app.get('/youtube', (req, res) => {
    res.send("<h2>Chai aur code</h2>")
})

app.get('/github', (req, res) => {
    res.json(gitHubData)
})

app.listen(process.env.PORT, () => {
    console.log(`Example app listening on port ${port}`)
})
