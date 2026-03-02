const notifications= [
    {
        user:"Mark Webber",
        action:"reacted to your recent post",
        extra:"My first tournament today!",
        time:"1m ago",
        unread:true,
        img:"avatar-mark-webber.webp"
    },
    {
    user: "Angela Gray",
    action: "followed you",
    time: "5m ago",
    unread: true,
    img: "avatar-angela-gray.webp"
  },
    {
    user: "Jacob Thompson",
    action: "has joined your group",
    extra: "Chess Club",
    time: "1 day ago",
    unread: true,
    img: "avatar-jacob-thompson.webp"
  },
 {
        user:"Rizky Hassanuddin",
        action:"sent you a private message",
        time:"5 days ago",
        unread:false,
        img:"avatar-rizky-hasanuddin.webp",
                message: "Hello.thanks for setting up the Chess Club.I've  been a member for a few weeks now and I'm already ahaving lots of fun and improving my game."

    },
    {
    user: "Kimberly Smith",
    action: "commented on your picture",
    time: "1 week ago",
    unread: false,
    img: "avatar-kimberly-smith.webp"
  },
  {
    user: "Nathan Peterson",
    action: "reacted to your recent post",
    extra: "5 end-game strategies to increase your win rate",
    time: "2 weeks ago",
    unread: false,
    img: "avatar-nathan-peterson.webp"
  },
    {
    user: "Anna Kim",
    action: "left the group",
    extra: "Chess Club",
    time: "2 weeksago",
    unread: false,
    img: "avatar-anna-kim.webp"
  },

];
function renderNotifications() {
    const container= document.getElementById("notifications");
    container.innerHTML='';
    notifications.forEach(n=>{
        const bgcolor= n.unread ? "bg-[hsl(211,68%,97%)]" : "bg-white";
        const dot= n.unread ? `<span class="inline-block w-2 h-2 bg-red-500 rounded-full ml-1"></span>` : "";
        container.innerHTML += `
        <div class="flex gap-y-4 p-4 rounded-lg ${bgcolor}">
        <img src="${n.img}" class="w-10 mr-6 h-10 rounded-full">
        <p>
        <strong>${n.user}</strong>
        ${n.action}
       ${n.extra ? `<strong>${n.extra}</strong> `:""}
       ${dot}
       <br>
         <span class="text-gray-400 text-xs">${n.time}</span>
</p>
</div>
${n.message ? `
            <p class="mt-2 w-[90%] ml-auto p-3 text-sm border border-gray-300 rounded-md bg-gray-50 text-gray-700">
                ${n.message}
            </p>
            ` : ""}
        </div>
        `;
        
    });
    updateCount();
}
function updateCount(){
    const unreadTotal = notifications.filter(n => n.unread).length;
    document.getElementById("count").textContent = unreadTotal;
}
 document.getElementById("markRead")
  .addEventListener("click", () => {

    notifications.forEach(n => {
      n.unread = false;
    });

    renderNotifications();
  });


renderNotifications();