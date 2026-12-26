// Made for Vaishnavi — in simple, honest words, just like I'd actually say them.
export const site = {
  name: "For Vaishnavi",
  tagline: "Kuch kehna tha tumse, Vaishnavi...",
  title: "For Vaishnavi",
  description: "Ek chhota sa page, sirf tumhare liye, Vaishnavi.",
  look: "elegant",
  accent: "#a4133c",
  mode: "dark",
  cta: { label: "Meri baat padho", href: "#about" },

  order: ["hero", "about", "gallery", "services", "songs", "testimonials", "banner"],

  hero: {
    layout: "poster",
    eyebrow: "Sirf tumhare liye",
    title: "Vaishnavi, *kuch kehna tha*",
    text: "Pata nahi seedha bol paunga ya nahi, isliye ye chhota sa page bana diya. Neeche scroll karo — jo bolna tha, sab yahin likh diya hai.",
    primary: { label: "Meri baat padho", href: "#about" },
    secondary: { label: "Gaane suno", href: "#songs" },
    facts: [
      { value: "Just me", label: "ek ladka jo nervous hai" },
      { value: "1 page", label: "jo bol nahi paya, likh diya" },
      { value: "Sach mein", label: "koi filter nahi" },
    ],
    art: ["heart", "flower", "star", "sparkle", "heart"],
  },

  about: {
    eyebrow: "Meri Baat",
    title: "Vaishnavi, *sunno na*",
    tone: "tint",
    paragraphs: [
      "Vaishnavi, main kabse kuch kehna chahta tha, par samne aake bol hi nahi pata. Isliye ye page bana diya — taaki kam se kam tumhe pata chal jaye ki mere dil mein kya hai.",
      "Jab bhi tumse baat hoti hai, mera din sach mein achha ho jata hai. Tum hass do to saari tension khatam. Kabhi-kabhi toh bas tumhe dekh ke hi khush ho jata hoon, bina kisi wajah ke.",
      "Main koi bada wala love letter nahi likh raha. Bas itna sach hai — tum mujhe bahut pasand ho. Jaise ho, waise hi. Tumhari smile, tumhari baatein, tumhara nature... sab kuch.",
      "Agar tumhe bhi kabhi aisa feel ho, to bata dena. Aur agar nahi, to bhi koi pressure bilkul nahi hai. Main bas chahta tha tumhe sach pata ho, bas.",
    ],
    stats: [
      { value: "Roz", label: "tum yaad aati ho" },
      { value: "Bahut", label: "pasand ho tum" },
      { value: "Sach mein", label: "koi timepass nahi" },
    ],
    art: "heart",
  },

  gallery: {
    eyebrow: "Chhoti Chhoti Baatein",
    title: "Jo cheez mujhe *tumhari yaad dilati hai*",
    intro: "Tumhari koi photo nahi lagayi maine — bas ye chhoti baatein, kyunki inko dekh ke bhi tum hi yaad aati ho.",
    items: [
      { caption: "Tumhari smile", art: "flower", note: "mera din ban jata hai", hue: 345 },
      { caption: "Tumhari hasi", art: "sparkle", note: "sabse achhi awaaz", hue: 20 },
      { caption: "Tumhari baatein", art: "heart", note: "sunne ka mann karta hai bas", hue: 350 },
      { caption: "Tumhari aankhein", art: "star", note: "unme kho sa jata hoon", hue: 280 },
      { caption: "Tumhare saath time", art: "bloom", note: "wo best lagta hai", hue: 320 },
      { caption: "Bas tum", art: "dawn", note: "Vaishnavi, sirf tum", hue: 15 },
    ],
  },

  services: {
    eyebrow: "Sach Baat",
    title: "Jo main *bol nahi pata*",
    intro: "Ye wo baatein hain jo main tumhare saamne kehne se sharma jata hoon.",
    items: [
      { icon: "smile", title: "Tumhari smile", text: "Tum hass do, to mera mood khud achha ho jata hai. Shayad tumhe pata bhi nahi hoga, par sach hai ye." },
      { icon: "heart", title: "Tumhara nature", text: "Tum jis tarah se sabse baat karti ho, samajhti ho — mujhe ye sab bahut achha lagta hai tumme." },
      { icon: "chat", title: "Tumse baat karna", text: "Tumse baat karne ka mann roz karta hai. Chhoti si baat bhi tumse ho, to din achha lagta hai." },
      { icon: "star", title: "Bas tum ho", text: "Koi khaas wajah nahi hai, Vaishnavi. Tum ho, aur tum mujhe bahut pasand ho. Bas itni si baat hai." },
    ],
  },

  songs: {
    eyebrow: "Hamare Gaane",
    title: "Ye gaane *tumhari yaad dilate hain*",
    intro: "Hindi gaane jo sunte hi tum yaad aati ho. Play karke sunna, ok?",
    tone: "tint",
    items: [
      { title: "Tum Hi Ho", artist: "Arijit Singh", trackId: "56zZ48jdyY2oDXHVnwg5Di", note: "Ye gaana sunte hi bas tum yaad aati ho." },
      { title: "Kesariya", artist: "Arijit Singh", trackId: "6VBhH7CyP56BXjp8VsDFPZ", note: "Tera hua... sach mein, dil bas tumhara sa lagta hai." },
      { title: "Pehle Bhi Main", artist: "Vishal Mishra", trackId: "7yDHHVKLbvDmVw1XXhDDIO", note: "Jaise main pehle tha, waise tumse milne ke baad nahi raha." },
      { title: "Raataan Lambiyan", artist: "Jubin Nautiyal, Asees Kaur", trackId: "2rOnSn2piaqLAlYjtfUBlY", note: "Raaton ko bhi bas tumhari hi baatein yaad aati hain." },
      { title: "Tera Ban Jaunga", artist: "Akhil Sachdeva, Tulsi Kumar", trackId: "5KYNAWC1FGIrNeUysLXFfV", note: "Dheere-dheere bas tumhara sa hota ja raha hoon." },
      { title: "Chaiyya Chaiyya", artist: "Sukhwinder Singh, Sapna Awasthi", trackId: "5H4rKylLnO8KrmdXTRhj5s", note: "Thoda purana, thoda special — tumhari tarah." },
    ],
  },

  testimonials: {
    eyebrow: "Dil Ki Baat",
    title: "Jo main *kehna chahta hoon*",
    intro: "Ye lines meri hain, Vaishnavi. Bilkul sach, bina koi sajawat ke.",
    items: [
      { quote: "Vaishnavi, tum mujhe sach mein bahut pasand ho. Ye koi mazak nahi hai.", name: "Meri baat", role: "dil se sach" },
      { quote: "Mujhe nahi pata tum kya jawab dogi, par main apna sach chhupana nahi chahta tha.", name: "Meri baat", role: "bina pressure ke" },
      { quote: "Agar kabhi mann kare, ek coffee peene chalte hain. Bas baat karenge, dheere-dheere jaanenge ek dusre ko.", name: "Meri baat", role: "ek chhoti si request" },
    ],
  },

  banner: {
    eyebrow: "Aakhiri Baat",
    title: "Vaishnavi, *I really like you*",
    text: "Maine jo kehna tha, keh diya — ab tumhari baari hai, jaldi nahi, bilkul aaram se soch ke jawab dena. Haan ho ya na ho, dost to hum rahenge hi. Bas ye yaad rakhna, tum kisi ko bahut pasand ho.",
    primary: { label: "Upar se dobara padho", href: "#top" },
  },

  footer: {
    text: "Sirf tumhare liye banaya gaya, Vaishnavi. Dil se.",
    links: [{ label: "Upar jao", href: "#top" }],
  },
};
