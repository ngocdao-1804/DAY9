//data:
const employees = [
  {
    id: 1,
    name: "Nguyễn Văn A",
    email: "nva@company.com",
    phoneNumber: "0901234567",
    gender: "Male",
    position: "Developer",
    salary: 2000,
  },
  {
    id: 2,
    name: "Trần Thị B",
    email: null,
    phoneNumber: "0912345678",
    gender: "Female",
    position: "Tester",
    salary: 1200,
  },
  {
    id: 3,
    name: "Lê Văn C",
    email: "lvc@company.com",
    phoneNumber: null,
    gender: "Male",
    position: "Developer",
    salary: 1800,
  },
  {
    id: 4,
    name: "Phạm Thị D",
    email: null,
    phoneNumber: null,
    gender: "Female",
    position: "HR",
    salary: 1000,
  },
  {
    id: 5,
    name: "Hoàng Văn E",
    email: "hve@company.com",
    phoneNumber: "0934567890",
    gender: "Male",
    position: "Manager",
    salary: 3500,
  },
  {
    id: 6,
    name: "Ngô Thị F",
    email: "ntf@company.com",
    phoneNumber: null,
    gender: "Female",
    position: "Designer",
    salary: 1500,
  },
  {
    id: 7,
    name: "Vũ Văn G",
    email: null,
    phoneNumber: "0956789012",
    gender: "Male",
    position: "Developer",
    salary: 2200,
  },
  {
    id: 8,
    name: "Đặng Thị H",
    email: "dth@company.com",
    phoneNumber: "0967890123",
    gender: "Female",
    position: "Tester",
    salary: 1300,
  },
  {
    id: 9,
    name: "Bùi Văn I",
    email: null,
    phoneNumber: null,
    gender: "Male",
    position: "HR",
    salary: 1100,
  },
  {
    id: 10,
    name: "Đoàn Thị J",
    email: "dtj@company.com",
    phoneNumber: "0989012345",
    gender: "Female",
    position: "Manager",
    salary: 3200,
  },
  {
    id: 11,
    name: "Trương Văn K",
    email: "tvk@company.com",
    phoneNumber: "0990123456",
    gender: "Male",
    position: "Developer",
    salary: 1900,
  },
  {
    id: 12,
    name: "Lý Thị L",
    email: null,
    phoneNumber: "0909876543",
    gender: "Female",
    position: "Designer",
    salary: 1600,
  },
  {
    id: 13,
    name: "Mai Văn M",
    email: "mvm@company.com",
    phoneNumber: null,
    gender: "Male",
    position: "Tester",
    salary: 1400,
  },
  {
    id: 14,
    name: "Phan Thị N",
    email: "ptn@company.com",
    phoneNumber: "0923456789",
    gender: "Female",
    position: "HR",
    salary: 1050,
  },
  {
    id: 15,
    name: "Trịnh Văn O",
    email: null,
    phoneNumber: "0945678901",
    gender: "Male",
    position: "Developer",
    salary: 2500,
  },
  {
    id: 16,
    name: "Lâm Thị P",
    email: "ltp@company.com",
    phoneNumber: null,
    gender: "Female",
    position: "Manager",
    salary: 3000,
  },
  {
    id: 17,
    name: "Đào Văn Q",
    email: null,
    phoneNumber: "0965432109",
    gender: "Male",
    position: "Designer",
    salary: 1700,
  },
  {
    id: 18,
    name: "Đinh Thị R",
    email: "dtr@company.com",
    phoneNumber: "0987654321",
    gender: "Female",
    position: "Tester",
    salary: 1250,
  },
  {
    id: 19,
    name: "Tôn Văn S",
    email: null,
    phoneNumber: null,
    gender: "Male",
    position: "Developer",
    salary: 2100,
  },
  {
    id: 20,
    name: "Châu Thị T",
    email: "ctt@company.com",
    phoneNumber: "0912349876",
    gender: "Female",
    position: "HR",
    salary: 1150,
  },
];

//////////////////////1/ lọc nhan vien khong co sdt
// const employeesWithNoPhoneNumber = employees.filter(
//     (employee) => {
//         return employee.phoneNumber === null;
//     }
// )
// console.log(employeesWithNoPhoneNumber);
// ///////////////////////2/ lọc nv k có email
// const employeesWithNoEmail = employees.filter(
//     (employee) => {
//         return employee.email === null;
//     }
// )
// console.log(employeesWithNoEmail);

// //////////////////////////3/ lọc nv k có sdt & email
// const employeesWithNoEmailNorPhoneNumber = employees.filter(
//     (employee) => {
//         return employee.phoneNumber === null && employee.email === null;
//     }
// )
// console.log(employeesWithNoEmailNorPhoneNumber);

// biến đổi gtri email nv khong có email -> id_position@gmail.com
const newEmail = employees.map(
    (employee) => employee.email === null ? 
    `${employee.id}_${employee.position}@gmail.com`: employee.email
);
console.log(newEmail);

// tính số tiền lương cty trả trong 1 tháng
const totalSalary = employees.reduce((total, employee) => {
    return total+ employee.salary;
},0);
console.log(totalSalary);


//distructuring: thường dùng cho object (chỉ in ra một số value)
// const fixedNoPhoneNumber = employees.filter((employee) => {
//     const {phoneNumber, name} = employee;
//     console.log(phoneNumber);
//     return !phoneNumber;
//     // lấy cả email và phone bị null:
//     return !phoneNumber && !email;
// })
//list object
// const employee = [
//     {
//           id: 1,
//     name: "Nguyen Van A",
//     birthday: "20/10/2004",  
//     },
//     {
//           id: 2,
//     name: "Nguyen Van B",
//     birthday: "20/10/2004",  
//     },
//        {
//           id: 3,
//     name: "Nguyen Van F",
//     birthday: "20/10/2004",  
//     },
// ]
// console.log(employee[0].name);
// console.log(`ma nhan vien ${employee.id}. Ho ten:... Gioi tinh: ${employee.gender === "male"? "nam":"nữ"}`)
// //so sanh với mảng lồng nhau: 
// // console.log(employee[0][1])
// const filteredEmployees employee.filter((employee) => {
//     console.log(employee.salary); 1000000, 1500000, 12000000, 1800000
//     return employee.salary > 13000000
// });
// console.log(filteredEmployees)
//  OBJECT
// const employee = {
//     stt: 1,
//     hoVaTen: "Nguyen Van A",
//     ngaySinh: "20/10/2004",
// };


// const arr = [1,2,3];

// console.log(employee); {stt: 1, hoVaTen: `Nguyen Van A`}
// vừa key vừa value nếu gán stt = 1 -> chỉ ghi stt,