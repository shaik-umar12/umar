const table1=async()=>{
    const res1=await fetch("https://jsonplaceholder.typicode.com/posts/1/comments");
    const data=await res1.json();
    console.log(res1);
    console.log(data);
    const t=document.querySelector(".t-body")
    data.forEach((element)=>{
    const tr=document.createElement("tr");
    tr.innerHTML=`<td>${element.id}</td><td>${element.name}</td>
    <td>${element.email}</td><td>${element.body}</td>`;
    t.appendChild(tr);
    })
};
table1();

