import { Pipe, PipeTransform } from "@angular/core";
import { Student } from "../Models/Student";

@Pipe({
  name: 'filter'
})

export class FilterPipe implements PipeTransform{
  transform(students: Student[], selectedFilter: string = "All") {
    let filteredValue: Student[] = [];
    if(selectedFilter.toLowerCase() === 'all'){
      return students;
    }else{
      filteredValue = students.filter((student)=>{
        return student.gender.toLowerCase() === selectedFilter.toLowerCase();
      });
      return filteredValue;
    }
  }
}