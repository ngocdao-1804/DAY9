//list object
const employee = [
    {
          stt: 1,
    hoVaTen: "Nguyen Van A",
    ngaySinh: "20/10/2004",  
    },
    {
          stt: 2,
    hoVaTen: "Nguyen Van B",
    ngaySinh: "20/10/2004",  
    },
       {
          stt: 3,
    hoVaTen: "Nguyen Van F",
    ngaySinh: "20/10/2004",  
    },
]
//  object 
// const employee = {
//     stt: 1,
//     hoVaTen: "Nguyen Van A",
//     ngaySinh: "20/10/2004",
// };

console.log(employee[0].hoVaTen);
//so sanh với mảng lồng nhau: 
// console.log(employee[0][1])
// const arr = [1,2,3];

// console.log(employee); {stt: 1, hoVaTen: `Nguyen Van A`}
// vừa key vừa value nếu gán stt = 1 -> chỉ ghi stt,