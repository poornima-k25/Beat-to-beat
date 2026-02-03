import React, { useState } from "react";
import "./App.css";
const categories = ["All", "Streaming", "Production", "DJ", "Instruments"];
const tabs = ["Home", "Wishlist", "Installed"];
const apps = [
  {
    id: 1,
    name: "Spotify",
    rating: 4.8,
    size: "120 MB",
    category: "Streaming",
    icon: "https://upload.wikimedia.org/wikipedia/commons/1/19/Spotify_logo_without_text.svg",

    url: "https://open.spotify.com",
    description: "Stream music, podcasts and playlists.",
    features: ["Offline music", "Podcasts", "Playlists"],
    screenshots: [
      "https://imgs.search.brave.com/WB1QfLr1umiZilWZkdSHrnDlfOc82tfEgPZK4WQs2HI/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9zb3Vu/ZGNhbXBzLmNvbS93/cC1jb250ZW50L3Vw/bG9hZHMvMjAyNS8x/MC9rZWtlLXBhbG1l/ci10YXJhamktcC1o/ZW5zb24taW50ZXJ2/aWV3LmpwZw",
      "https://imgs.search.brave.com/7YJNYHWi9IBmjsVA0CVZokeJ4b2d_Sm8HGWIx43N9IY/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tLm1l/ZGlhLWFtYXpvbi5j/b20vaW1hZ2VzL0kv/ODE1c3V4QU5Vekwu/anBn",
      "https://imgs.search.brave.com/4yRIE_iKL9GlkksItRt6gvftQrB7qs8KUWFGxTukB4g/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tLm1l/ZGlhLWFtYXpvbi5j/b20vaW1hZ2VzL0kv/NzFJbXNMSjFib0wu/anBn",
      "https://imgs.search.brave.com/ddd-xEM2y7x7BJcuxSaFol1kRQIDH6d6a3Pen6wb0-I/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tLm1l/ZGlhLWFtYXpvbi5j/b20vaW1hZ2VzL0kv/NzF0V01IbXJ6cUwu/anBn",
      "https://imgs.search.brave.com/tNtfBAVkYTH1QSF0wKvFwijpYXO_mK9KmRh0kjtvOrs/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9zdGF0/aWMwLnNyY2RuLmNv/bS93b3JkcHJlc3Mv/d3AtY29udGVudC91/cGxvYWRzLzIwMjMv/MDcvc3BvdGlmeS10/aGlzLWlzLWFydGlz/dC1zZWFyY2guanBn/P3E9NTAmZml0PWNy/b3Amdz04MjUmZHBy/PTEuNQ",
      "https://imgs.search.brave.com/QwKPudYMuj0XIGuENaaeq4elDs7eqI2Z_fuSupZp4MA/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tLm1l/ZGlhLWFtYXpvbi5j/b20vaW1hZ2VzL0kv/ODE0ZzkzYkN6MEwu/anBn"
    ],
    reviews: [{ user: "Aarthi", text: "Amazing sound!" }]
  },

  {
    id: 2,
    name: "YouTube Music",
    rating: 4.6,
    size: "110 MB",
    category: "Streaming",
    icon: "https://imgs.search.brave.com/PgtAYtGsdmvAV6FEHjUl9N2VbzxwsJi5fD4-P7dc8uM/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9sb2dv/cy13b3JsZC5uZXQv/d3AtY29udGVudC91/cGxvYWRzLzIwMjEv/MDQvWW91dHViZS1N/dXNpYy1Mb2dvLTcw/MHgzOTQucG5n"
,
    url: "https://music.youtube.com",
    description: "Music streaming with videos and remixes.",
    features: ["Music videos", "Smart search"],
    screenshots: [
      "https://imgs.search.brave.com/GcliZtDLrvtUHZ9Sc5cmm_66Rsp33pngDgIfzBEJn8s/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93d3cu/ZWxpcm9zZS5jb20v/d3AtY29udGVudC91/cGxvYWRzLzIwMTIv/MDEvWW91VHViZS1G/ZWF0dXJlZC1Db250/ZW50LVByZXZpZXcu/cG5n",
      "https://imgs.search.brave.com/RERkWo8ye_5SWj_dOgpXJujuIE0v5aw188X-U0TVApA/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9zcC1h/by5zaG9ydHBpeGVs/LmFpL2NsaWVudC90/b193ZWJwLHFfZ2xv/c3N5LHJldF9pbWcs/d18yNDAwLGhfMTI1/Ni9odHRwczovL2Js/b2cuc25hcHBhLmNv/bS93cC1jb250ZW50/L3VwbG9hZHMvMjAy/My8wMS9ZVC1UaHVt/Ym5haWwtQmxvZy1Q/b3N0LmpwZw",
      "https://imgs.search.brave.com/rgoO3yMIKYQd_tqtPag6Twds6LzUsRGL_6Hq-2SnykI/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9ibG9n/LnZlZWZseS5jb20v/d3AtY29udGVudC91/cGxvYWRzLzIwMjEv/MDkvRmVhdHVyZWQt/Q2hhbm5lbHMtb24t/VGhlLVN0dWRpby5w/bmc",
      "https://imgs.search.brave.com/mSJ7s6qbR_vBXHMpXXQQWj_Zy1u45y3E04u1o2bhTAk/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9ibG9n/LnZlZWZseS5jb20v/d3AtY29udGVudC91/cGxvYWRzLzIwMjEv/MDkvRmVhdHVyZWQt/Q2hhbm5lbHMtb24t/WW91VHViZS5wbmc",
      "https://imgs.search.brave.com/p6-P8djAvD9GTM2Bm7Zs2k9dqSsw6_wDVOGCBfCTZak/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9zcC1h/by5zaG9ydHBpeGVs/LmFpL2NsaWVudC90/b193ZWJwLHFfZ2xv/c3N5LHJldF9pbWcs/d18xNjQ2LGhfMTA5/Mi9odHRwczovL2Js/b2cuc25hcHBhLmNv/bS93cC1jb250ZW50/L3VwbG9hZHMvMjAy/My8wMS9TY3JlZW4t/U2hvdC0yMDI0LTA5/LTI3LWF0LTEyLjE4/LjMzLVBNLnBuZw"
    ],
    reviews: [{ user: "Anjali", text: "Huge library!" }]
  },

  {
    id: 3,
    name: "SoundCloud",
    rating: 4.5,
    size: "95 MB",
    category: "Streaming",
    icon: "https://imgs.search.brave.com/w77C9QKmmZP4JFc_lfITqS7XBnfS4g_YRG_1daGPW4o/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly91eHdp/bmcuY29tL3dwLWNv/bnRlbnQvdGhlbWVz/L3V4d2luZy9kb3du/bG9hZC9icmFuZHMt/YW5kLXNvY2lhbC1t/ZWRpYS9zb3VuZGNs/b3VkLWxvZ28taWNv/bi5wbmc"
,
    url: "https://soundcloud.com",
    description: "Discover indie artists and trending tracks.",
    features: ["Indie artists", "Trending tracks"],
    screenshots: [
      "https://imgs.search.brave.com/_CpYPM5RrleSQRKVXKf7WXFbXmqhH53w2b7OAdnW_G4/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9zY2xv/dWRwbGF5bGlzdGRv/d25sb2FkZXIuYXBw/L2Fzc2V0cy9jb3B5/LXNvdW5kY2xvdWQt/c29uZy11cmwud2Vi/cA",
      "https://imgs.search.brave.com/R3IdmqZmDXakkqhZatHBXnQY7PRxzGl0ygH8xnF_w6w/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9jZG4u/cHJvZC53ZWJzaXRl/LWZpbGVzLmNvbS82/MmEwYTAxNjg3NTZi/N2UxMmJiYzY1ZDMv/NjY1ODhmYmNiYjBi/NDM4Y2UxZjY4MGNh/X1NvdW5kQ2xvdWRf/TGlraW5nQ29tbWVu/dHNGZWF0dXJlX0Fz/c2V0c19TdGF0aWNf/NDQweDQ0MC5qcGc",
      "https://imgs.search.brave.com/XFiHSWbmpfikX_BvhZa5scLGS5scTOWyNE97Jh_TxY4/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9jZG4u/cHJvZC53ZWJzaXRl/LWZpbGVzLmNvbS82/MmEwYTAxNjg3NTZi/Nzk1ZGViYzY1YmMv/NjYxZDMyYmY5OGI5/ZjlhNzk2NWZlOWM3/X25ld19kaXN0cjA0/LmpwZw",
      "https://imgs.search.brave.com/6n6iN63A4nshNqoNS-NGa6Gyycw8bQJ5SKDmDCW7iZs/rs:fit:0:180:1:0/g:ce/aHR0cHM6Ly90My5m/dGNkbi5uZXQvanBn/LzE4LzA2LzQwLzM0/LzM2MF9GXzE4MDY0/MDM0OTlfZ1RiTjRM/T2lNTFBFdVNGanl4/VWpzT0dBYjlnSWdB/M0guanBn",
      "https://imgs.search.brave.com/QFfHmmGJ3Y4fX8KdFFLjCaZAFKDaP0sW4hJqIWhzfOs/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9jeWJl/cnBybXVzaWMuY29t/L3dwLWNvbnRlbnQv/dXBsb2Fkcy8yMDIz/LzA5L3Rhc2gtOTE1/eDEwMjQuanBn"
    ],
    reviews: [{ user: "Rahul", text: "Best for indie music!" }]
  },

  {
    id: 4,
    name: "Apple Music",
    rating: 4.7,
    size: "130 MB",
    category: "Streaming",
    icon: "https://imgs.search.brave.com/D_AV1FiyXbc33Ce5ruxyIyQsRGm5z3mnfK4o3q07swE/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzL2Q1L2Uy/L2E0L2Q1ZTJhNDY1/ZTRmMTk3YTJiOWE3/YTc5NGRjMDZmZjlj/LmpwZw"
,
    url: "https://music.apple.com",
    description: "Apple’s premium music streaming service.",
    features: ["Lossless audio", "Offline listening"],
    screenshots: [
      "https://imgs.search.brave.com/wMxQ7KNnCEQswHuwZpl9CasqufYP4UVe0DlldLyd7Uo/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9jZG4u/bW9zLmNtcy5mdXR1/cmVjZG4ubmV0Lzl1/Vm1qY0NIQmk4SjlE/ZzlNaGpFMlYuanBn",
      "https://imgs.search.brave.com/iCn3vmzrhogppVFIGmaTkcJo-LGkyVhbURnuu0An60Q/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93d3cu/YXBwbGUuY29tL2lu/L2FwcGxlLW11c2lj/L2ltYWdlcy9vdmVy/dmlldy9ib2NfbXVz/aWNfc2luZ19fZHpn/OXM4dnducDhpX2xh/cmdlLmpwZw",
      "https://imgs.search.brave.com/WQIwVEYpWwsj_YbDHaBluPodWSGpShSDy3d7QSv2l-4/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pbWFn/ZXMubWFjcnVtb3Jz/LmNvbS90LzZxbjI2/VVlqcnVIdWcwei1W/VzUzLVdjSE1yVT0v/NDAweDAvYXJ0aWNs/ZS1uZXcvMjAyMS8w/NS9pUGhvbmUtSGkt/RmktQXBwbGUtTXVz/aWMtRmVhdHVyZS5q/cGc_bG9zc3k",
      "https://imgs.search.brave.com/SNk4Ntd9lOqKg_PNV6UNZN2A1YPPji4QbErSUsAAtQY/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pbWFn/ZXMubWFjcnVtb3Jz/LmNvbS90L3BmT0sz/aDhZYnExWEJ3bS0y/MjluUXZQT2pQYz0v/NDAweDAvYXJ0aWNs/ZS1uZXcvMjAxOS8w/Mi9hZGQtYS1waG90/by10by1hLXBsYXls/aXN0LWluLWFwcGxl/LW11c2ljLTgwMHg1/MTEuanBnP2xvc3N5",
      "https://imgs.search.brave.com/_jUzDRMJgm7yuyztIA024EVDPo3MW13k_U7I69PhfR0/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93d3cu/YXBwbGUuY29tL3Yv/YXBwbGUtbXVzaWMv/YWYvaW1hZ2VzL292/ZXJ2aWV3L2JvY19j/bGFzc2ljYWxfX2Rx/bHIydXo3ajIweV9s/YXJnZS5qcGc"
    ],
    reviews: [{ user: "Karthik", text: "Super quality!" }]
  },

  {
    id: 5,
    name: "FL Studio",
    rating: 4.8,
    size: "1.2 GB",
    category: "Production",
    icon: "https://imgs.search.brave.com/aDt4FL0JJ_YDLA8e0-DkAlW7IoiilVcqul1RTgl0GoY/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzL2NmLzg3/LzU2L2NmODc1NjYy/NjYyYTQ3MjIxNGMx/ZjIzMGE4ODFiMWNl/LmpwZw"
,
    url: "https://www.image-line.com/flstudio/",
    description: "Professional DAW for music production.",
    features: ["Beat making", "Mixing"],
    screenshots: [
      "https://imgs.search.brave.com/Yh9hpJrOGMK2P__2fF0i6i74WBH_dpxPUuXPK6Ofpoo/rs:fit:0:180:1:0/g:ce/aHR0cHM6Ly9wcmV2/aWV3LnJlZGQuaXQv/aXZlLWJlZW4tdXNp/bmctZmwtc3R1ZGlv/LWZvci1vdmVyLWEt/ZGVjYWRlLWFuZC1u/ZXZlci1rbmV3LXYw/LTA2bTVpOWtwdDJ2/YTEucG5nP2F1dG89/d2VicCZzPTI4NjZi/ZDRjOTE1ZDZiNDNj/ZmViMDMwYmY2ODZl/OWU0NjUyZDhlY2M",
      "https://imgs.search.brave.com/HzI6j5hkS3HcTCu0rP25Loje8R2aac8TysbY9rPdZH8/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9kYXd6/b25lLmNvbS93cC1j/b250ZW50L3VwbG9h/ZHMvMjAyNS8wNS9G/TC1TdHVkaW8tMjAy/NS1GTC1TdHVkaW8t/MjUtTW9iaWxlLVJh/Y2suanBn",
      "https://imgs.search.brave.com/yRn18Vv8SR1nTPKvrWD6HRHiNNF17IsZ-HH-a4Z6tKA/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93YWxs/cGFwZXJhY2Nlc3Mu/Y29tL2Z1bGwvMTkx/OTM3Mi5wbmc",
      "https://imgs.search.brave.com/o2FuYcV1zZRG5VD8i6HmD6ZVyBK4-ZsxHh4MuTuq1ro/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9kYXd6/b25lLmNvbS93cC1j/b250ZW50L3VwbG9h/ZHMvMjAyNS8wNy9G/TC1TdHVkaW8tMjAy/NS1FbXBoYXNpcy1t/YXN0ZXJpbmctY29t/cHJlc3Nvci1saW1p/dGVyLXBsdWdpbi5q/cGc",
      "https://imgs.search.brave.com/RFVQ_uYJLLLNFNl0dcavYOYZn7x774gqTcq3Rh2Bhzg/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9jeW1h/dGljcy1hc3NldHMu/c2ZvMi5jZG4uZGln/aXRhbG9jZWFuc3Bh/Y2VzLmNvbS8yMDE3/LzExLzEyLmpwZw"
    ],
    reviews: [{ user: "Rohit", text: "Industry standard." }]
  },

  {
    id: 6,
    name: "Ableton Live",
    rating: 4.8,
    size: "2 GB",
    category: "Production",
    icon: "https://imgs.search.brave.com/Q4UfOi-jXjHi9jdDJpaj8sy4IkLGF6SIPR3rUxPCzQ0/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9wNy5o/aWNsaXBhcnQuY29t/L3ByZXZpZXcvMTk3/LzU3Ni8xMDAyL2Fi/bGV0b24tbGl2ZS1i/YW5uZXItcG9pbnQt/b2Ytc2FsZS1kaXNw/bGF5LW90aGVycy10/aHVtYm5haWwuanBn"
,
    url: "https://www.ableton.com",
    description: "Music production and live performance software.",
    features: ["Live sets", "Recording"],
    screenshots: [
      "https://imgs.search.brave.com/UaiUdafdLshJUkRRRJ8UtX5vLFEXJyS5eVxXLl_msLA/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9ibG9n/LWFwaS5sYW5kci5j/b20vd3AtY29udGVu/dC91cGxvYWRzLzIw/MjIvMTIvQmVzdC1Q/aWFuby1WU1RfZmVh/dHVyZWQucG5n",
      "https://imgs.search.brave.com/ksSyaw_b15LeSppu4ZVQ_4tBYFhzo9k2nGJW509zxeU/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93d3cu/bGlmZXdpcmUuY29t/L3RobWIvVVZrSTZH/T01vWW42SEY5b0NM/SFpHWWROYy1NPS8x/NTAweDAvZmlsdGVy/czpub191cHNjYWxl/KCk6bWF4X2J5dGVz/KDE1MDAwMCk6c3Ry/aXBfaWNjKCkvcmV2/ZXJiLWRldmljZS0y/Ml8yMS04MDB4NDAw/LmpwZ19fODAwLjB4/NDAwLjBfcTg1X3N1/YnNhbXBsaW5nLTIt/ZDJjZGM4ZjQ5YzYw/NDY2MjgxOWZiODc3/ZmQ4ZGVkN2YuanBn",
      "https://imgs.search.brave.com/zEu436GmvmO8VIh27LkBvlQgAb9QjeGqlJvYavTKnn0/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pMC53/cC5jb20vd2lsbGt1/aG4uY29tL3dwLWNv/bnRlbnQvdXBsb2Fk/cy8yMDIwLzExL3Nj/cmVlbi1zaG90LTIw/MjAtMTEtMjMtYXQt/MS4xNC4xMy1wbS5w/bmc_cmVzaXplPTYz/MCwyOTAmc3NsPTE",
      "https://imgs.search.brave.com/ke58Pk_zI_ttB3iD7FGLCFSLY5l9lJC92UregnQfE3I/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9jZG4u/c2hvcGlmeS5jb20v/cy9maWxlcy8xLzA5/OTMvMzgwMC9maWxl/cy9wMTRzXzEwMjR4/MTAyNC5wbmc_dj0x/Njc1NzYzMzUx",
      "https://imgs.search.brave.com/DSpt1ntFdkXT6L11WSXU_JlfPiZDH4ilUKK2bvbiXR8/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9jZG4u/c2hvcGlmeS5jb20v/cy9maWxlcy8xLzA5/OTMvMzgwMC9maWxl/cy9wMnNfMTAyNHgx/MDI0LnBuZz92PTE2/NzU3NjI3NTk"
    ],
    reviews: [{ user: "Rohan", text: "Perfect for live shows." }]
  },

  {
    id: 7,
    name: "JioSaavn",
    rating: 4.7,
    size: "1.5 GB",
    category: "Production",
    icon: "https://imgs.search.brave.com/pFaJL9md2-COMRrAewpyWci13biADvPhmNHR-6bowjo/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9wbmdo/ZHByby5jb20vd3At/Y29udGVudC90aGVt/ZXMvcG5naGRwcm8v/ZG93bmxvYWQvc29j/aWFsLW1lZGlhLWFu/ZC1icmFuZHMvamlv/c2Fhdm4tYXBwLWlj/b24ucG5n"
,
    url: "https://www.apple.com/logic-pro/",
    description: "Apple’s professional DAW.",
    features: ["Recording", "Mixing"],
    screenshots: [
      "https://imgs.search.brave.com/D5eKcWb4a1wlEh3KJTMPd7rBErT2B4biJoyq_Wq326c/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9teWpp/b3N0YXRpYy5jZG4u/amlvLmNvbS9jbXMv/YXNzZXRzL2ppb2Fw/cHMvamlvc2Fhdm4v/amlvc2Fhdm5fZG93/bmxvYWRfbF8yeC53/ZWJw",
      "https://imgs.search.brave.com/VROgQWN4FWNMLPMzdUNuHPvwdupiG3RCG6HKc32RDvk/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly90ZWxl/Y29tdGFsay5pbmZv/L3dwLWNvbnRlbnQv/dXBsb2Fkcy8yMDE5/LzA4L2ppb3NhYXZu/LXNwb3RpZnktY29t/cGFyaXNvbi5qcGc",
      "https://imgs.search.brave.com/KuAKeVfgSL-GN9RdRJdx7nlIUxvOmusPqckssScrbN8/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly90ZWxl/Y29tdGFsay5pbmZv/L3dwLWNvbnRlbnQv/dXBsb2Fkcy8yMDI1/LzExL2ppb3NhYXZu/LW5vdy1oYXMtbW9y/ZS10aGFuLTUwMC1t/aWxsaW9uLmpwZw",
      "https://imgs.search.brave.com/NW5hO_oSL6hdsNeqUnPq8A1vwbRbl1_hsigPFsdAqvU/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9nZXRt/b2RzYXBrLmNvbS9z/dG9yYWdlL21lZGlh/LzIwMjUvOC9qaW9z/YWF2bi1tb2QtYXBr/LTIud2VicA",
      "https://imgs.search.brave.com/ak66uqPP3YISMNo0zm_x-cwRNQabHHqC84nolTNSALc/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9wbGF5/LWxoLmdvb2dsZXVz/ZXJjb250ZW50LmNv/bS9Memw2T01KRVZV/SjNwcWM0eFhpVEds/aE15clh3enN2XzZG/dTBuRXpQQmJHTFFh/ZVYxcUVxYVpzb1lq/Ulhyb0tKNHFNPXc1/MjYtaDI5Ni1ydw"
    ],
    reviews: [{ user: "Sanjay", text: "Best for Mac." }]
  },

  {
    id: 8,
    name: "GarageBand",
    rating: 4.6,
    size: "600 MB",
    category: "Instruments",
    icon: "https://imgs.search.brave.com/capmcqwmhUdR6kxGyR6a2STqQSMSTHmihe3BAjYWPyc/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pLnJl/ZGQuaXQvOWR4NDQ2/cmtiNnpmMS5qcGVn"
,
    url: "https://www.apple.com/mac/garageband/",
    description: "Create music using virtual instruments.",
    features: ["Loops", "Virtual instruments"],
    screenshots: [
      "https://imgs.search.brave.com/Ca6V2RY5ofro5xCWsuCjc71LJKOmWX28DPZ3SuX0l0U/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9jZG4u/cHJvZC53ZWJzaXRl/LWZpbGVzLmNvbS82/NjM0YThmOGRkOWIy/YTYzYzllNmJlODMv/Njc0ZGZkZTQ3ZjFk/NWMyNGRjYjhjZDli/X2dhcmFnZWJhbmQt/Zm9yLWR1bW1pZXMt/M3JkLWVkaXRpb24t/Y292ZXItOTc4MTM5/NDIwNDAxNC5qcGVn",
      "https://imgs.search.brave.com/v8ejXoWCB7n76INHVYTHygvLMrLIbHg6JvQ2iUrNKcE/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pbWFn/ZXMubWFjd29ybGQu/Y28udWsvY21zZGF0/YS9mZWF0dXJlcy8z/Njc2NTQzL2hvdy10/by11c2UtZ2FyYWdl/YmFuZC1vbi1pcGhv/bmUtYW5kLWlwYWQt/ZHJ1bW1lcl90aHVt/Yi5wbmc",
      "https://imgs.search.brave.com/KRlLya2kCX1LLSih9tyR19o6Q34Xkrc88GHE9on-EFk/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9zdHMu/ZG9pdC53aXNjLmVk/dS9tYW51YWxzL2dh/cmFnZWJhbmQvaW1h/Z2VzL3Byb2plY3Qt/dHlwZXMucG5n",
      "https://imgs.search.brave.com/WWPgbWOC3J2HwEdKueV_wmq4gFj40MZCD0uUBdn1NKA/rs:fit:0:180:1:0/g:ce/aHR0cHM6Ly9iLnRo/dW1icy5yZWRkaXRt/ZWRpYS5jb20vV0Fk/eDlKQzREU0R1WkNT/Q0d1R2FTNTlTUTc3/bGtLN2d3MFVmT0RB/bTh1cy5qcGc",
      "https://imgs.search.brave.com/xy0j7TUXYSX_rNFOGKvV_Djo2_Cm68BX60aiId8-12I/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93d3cu/ZGF0b2Ntcy1hc3Nl/dHMuY29tLzE3NzQ2/LzE2ODE0MDA5ODct/YWRkLWEtdHJhY2st/Z2FyYWdlYmFuZC5q/cGc"
    ],
    reviews: [{ user: "Neha", text: "Beginner friendly!" }]
  },

  {
    id: 9,
    name: "Serato DJ",
    rating: 4.5,
    size: "800 MB",
    category: "DJ",
    icon: "https://imgs.search.brave.com/SBHYCY3bnXq1b8sh8CZOW_xvVdLZa17IBFJBuhckq_8/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9jZG4u/d2FsbHBhcGVyc2Fm/YXJpLmNvbS84Ni81/My9NV3lrdjIuanBn"
,
    url: "https://serato.com/dj",
    description: "Professional DJ mixing software.",
    features: ["Scratching", "Live mixing"],
    screenshots: [
      "https://imgs.search.brave.com/uhJCyallVFf07wY9EuVw0OPAsLvH8VIvDVXzJ2IafL4/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9jZG4u/Z2Vhcm5ld3MuY29t/L3dwLWNvbnRlbnQv/dXBsb2Fkcy8yMDI1/LzA4L3NlcmF0b19z/cG90aWZ5X3RlYXNl/ci0xMDI0eDU2NS5q/cGc",
      "https://imgs.search.brave.com/irxwqahk5sDLAuSa9R5FAuG3Z6jgs8KmBQ81tiW5phk/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9jZG4u/c2FuaXR5LmlvL2lt/YWdlcy80ejh1eHg0/cC9wcm9kdWN0aW9u/LzNmNzAwMzQ2NDk4/MWEwMzkwNWQwMzU3/ZGJiMTM2NjUzMDE2/YzljNjUtMTUwMHg4/NDQuanBnP3c9NDQ0",
      "https://imgs.search.brave.com/Rv4xjzrwxXHqcN1VVxIm0UQergZTQA0Q8q0c4TloPqI/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9taWRu/aWdodHJlYmVscy5j/b20vd3AtY29udGVu/dC91cGxvYWRzLzIw/MjUvMDgvc3BvdGlm/eS1kbS5hdmlm",
      "https://imgs.search.brave.com/63pfJIBvNKaHuf-GcJATlVnn3q569zkwPdUSnKQ4VuA/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9kai5z/dHVkaW8vX25leHQv/aW1hZ2U_dXJsPWh0/dHBzOi8vZXUtY2Vu/dHJhbC0xLXNoYXJl/ZC1ldWMxLTAyLmdy/YXBoYXNzZXRzLmNv/bS9BWlAzaWR1cVZS/Zk9TUVRjY28xWWh6/L1pVRUxBRTRUUXh5/cGdTTXpjNERYJnc9/MTQ4NyZxPTMw",
      "https://imgs.search.brave.com/dKDehLGPp11tak5TI-Ai30kRXhQAfwPYKR1dS_n2yQI/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9kai5z/dHVkaW8vX25leHQv/aW1hZ2U_dXJsPWh0/dHBzOi8vZXUtY2Vu/dHJhbC0xLXNoYXJl/ZC1ldWMxLTAyLmdy/YXBoYXNzZXRzLmNv/bS9BWlAzaWR1cVZS/Zk9TUVRjY28xWWh6/L2VJaFM5Q3RGU05T/UjhuSkhCZjhiJnc9/MTQ4NyZxPTMw"
    ],
    reviews: [{ user: "Meera", text: "Best DJ tool!" }]
  },

  {
    id: 10,
    name: "Virtual DJ",
    rating: 4.4,
    size: "700 MB",
    category: "DJ",
    icon: "https://imgs.search.brave.com/qRkVsDI4VpqbKIuS4UrQ5Ce8qdkWRnAenOJnvNzq0ik/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93d3cu/Y2xpcGFydG1heC5j/b20vcG5nL21pZGRs/ZS8yOTktMjk5NjQx/OF92aXJ0dWFsZGot/OC1vbi10aGUtbWFj/LWFwcC1zdG9yZS12/aXJ0dWFsLWRqLTgt/bG9nby5wbmc"
,
    url: "https://www.virtualdj.com",
    description: "DJ software with real-time effects.",
    features: ["Beat sync", "Effects"],
    screenshots: [
      "https://imgs.search.brave.com/8_LTvk6max5vf9DYJwyi7PkG_Uq15N3pEKIwI6JjlAk/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93d3cu/YXVkaWNhYmxlLmNv/bS9pbWFnZXMvYXBw/bGUtbXVzaWMtdGlw/cy9jb252ZXJ0ZWQt/aXR1bmVzLWF1ZGlv/LmpwZw",
      "https://imgs.search.brave.com/x2eXRFpA2CRrFbf4UcUMO22WhDrPCsBALBu3tMYQLxM/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9zY290/dGV2YW5zZGouY29t/L3dwLWNvbnRlbnQv/dXBsb2Fkcy8yMDI1/LzAxL2FpLWRqLXdv/cmtmbG93LW9wdGlt/aXphdGlvbi1mdXR1/cmlzdGljLWR1YWwt/bW9uaXRvci10aW1l/bGluZXNfcmVzdWx0/LTYwMHg5MDAud2Vi/cA",
      "https://imgs.search.brave.com/X4zmSsOss8hrcREQip-TSUz-mTNjWHmSsEe2ZQz6NZQ/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9zdGF0/aWMwLm1ha2V1c2Vv/ZmltYWdlcy5jb20v/d29yZHByZXNzL3dw/LWNvbnRlbnQvdXBs/b2Fkcy93bS8yMDI1/LzExL2NvcHlwYXJ0/eS1ydW5uaW5nLWlu/LWEtYnJvd3Nlci1p/bi13aW5kb3dzLTEx/LkpQRz9xPTQ5JmZp/dD1jcm9wJnc9MjAw/Jmg9MTQwJmRwcj0y",
      "https://imgs.search.brave.com/IlY0n3u-9He69OVu1v71-mjhp5VsYbfvlZjLUG2tEEY/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pbWFn/ZXMudml3aXphcmQu/Y29tL2ltYWdlcy9h/cHBsZS1tdXNpYy1j/b252ZXJ0ZXIvYnJv/d3NlLWFwcGxlLW11/c2ljLWNhdGFsb2cu/cG5n",
      "https://imgs.search.brave.com/d2Upwh8a1yC_MCVrPSAUFcSHR98lmuLPjmYKt_qd5QY/rs:fit:0:180:1:0/g:ce/aHR0cHM6Ly93d3cu/dHVuZWNhYmxlLmNv/bS9pbWFnZXMvYXJ0/aWNsZS9hZGQtbmV3/LXBsYXlsaXN0LW9u/LXZpcnR1YWwtZGou/anBn"
    ],
    reviews: [{ user: "Aman", text: "Easy to use." }]
  }
];

function App() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [installed, setInstalled] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [installing, setInstalling] = useState({});
  const [tab, setTab] = useState("Home");
  const [page, setPage] = useState("HOME");
  const [currentApp, setCurrentApp] = useState(null);

  const installApp = async (id) => {
    if (installed.includes(id)) return;

    setInstalling(prev => ({ ...prev, [id]: 0 }));

    const interval = setInterval(() => {
      setInstalling(prev => {
        const value = prev[id] + 20;
        if (value >= 100) {
          clearInterval(interval);
          setInstalled(i => [...i, id]);
          const copy = { ...prev };
          delete copy[id];
          return copy;
        }
        return { ...prev, [id]: value };
      });
    }, 300);
  };

  const uninstallApp = (id) => {
    setInstalled(installed.filter(i => i !== id));
  };

  const toggleWishlist = (id) => {
    setWishlist(prev =>
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const openApp = (url) => {
    window.open(url, "_blank");
  };

  const filteredApps = apps.filter(
    app =>
      (category === "All" || app.category === category) &&
      app.name.toLowerCase().includes(search.toLowerCase())
  );

  const visibleApps =
    tab === "Home"
      ? filteredApps
      : tab === "Wishlist"
      ? apps.filter(a => wishlist.includes(a.id))
      : apps.filter(a => installed.includes(a.id));

  if (page === "DETAILS" && currentApp) {
    const isInstalled = installed.includes(currentApp.id);

    return (
      <div className="container page">
        <button className="back-btn" onClick={() => setPage("HOME")}>
          ← Back
        </button>

        <div className="details">
   

          <h2>
            {currentApp.name}
            {isInstalled && <span className="installed-badge">Installed</span>}
          </h2>

          <div className="stars">
            {"★".repeat(Math.floor(currentApp.rating))}
            {"☆".repeat(5 - Math.floor(currentApp.rating))}
          </div>

          <p>📦 {currentApp.size}</p>

          {installing[currentApp.id] !== undefined ? (
            <div className="progress">Installing {installing[currentApp.id]}%</div>
          ) : isInstalled ? (
            <div style={{ display: "flex", gap: "10px" }}>
              <button className="btn uninstall" onClick={() => uninstallApp(currentApp.id)}>Uninstall</button>
              <button className="btn install" onClick={() => openApp(currentApp.url)}>Open</button>
            </div>
          ) : (
            <button className="btn install" onClick={() => installApp(currentApp.id)}>Install</button>
          )}

          <button
            className="btn wishlist"
            onClick={() => toggleWishlist(currentApp.id)}
          >
            {wishlist.includes(currentApp.id) ? "❤️ Wishlisted" : "🤍 Add to Wishlist"}
          </button>

          <h3>About this app</h3>
          <p className="description">
  {currentApp.description}
</p>

          <h3>About the App</h3>
          <div className="screenshots">
            {currentApp.screenshots.map((img, i) => (
              <img key={i} src={img} alt="screenshot" />
            ))}
          </div>

          <h3>Features</h3>
          <div className="features-grid">
            {currentApp.features.map((f, i) => (
              <div key={i} className="feature-card">{f}</div>
            ))}
          </div>

          <h3>User Reviews</h3>
          <div className="reviews">
            {currentApp.reviews.map((r, i) => (
              <div key={i} className="review-card">
                <strong>{r.user}</strong>
                <p>{r.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <header className="header">
        <h1>🎧 BeatToBeat</h1>
        <input
          placeholder="Search music apps"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        <div style={{ display: "flex", gap: "10px", fontSize: "14px" }}>
          Installed: {installed.length} | Wishlist: {wishlist.length}
        </div>
      </header>
      <div className="categories">
        {categories.map(cat => (
          <button
            key={cat}
            className={category === cat ? "active" : ""}
            onClick={() => setCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid">
        {visibleApps.map(app => (
          <div
            key={app.id}
            className="card"
            onClick={() => {
              setCurrentApp(app);
              setPage("DETAILS");
            }}
          >
            <img
  src={app.icon}
  alt={app.name}
  onError={(e) => {
    e.target.src =
      "https://cdn-icons-png.flaticon.com/512/1829/1829586.png";
  }}
/>

            <h3>{app.name}</h3>
            <span className="chip">{app.category}</span>
          </div>
        ))}
      </div>

      <nav className="bottom-nav">
        {tabs.map(t => (
          <button
            key={t}
            className={tab === t ? "active" : ""}
            onClick={() => setTab(t)}
          >
            {t}
          </button>
        ))}
      </nav>
    </div>
  );
}

export default App;     