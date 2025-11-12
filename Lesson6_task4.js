let i = 0;
while (i < 3){
    let newStudent = prompt('Введите имя нового студента!');
    if (newStudent) {
    newStudent = newStudent.trim();
    alert(`Добро пожаловать, ${newStudent}!`);
  }
   i++;
}

let r = 0;
do {
    let newStudent = prompt('Введите имя нового студента!');
    if (newStudent) {
    newStudent = newStudent.trim();
    alert(`Добро пожаловать, ${newStudent}!`);
    }
    r++;
} while(r < 3);