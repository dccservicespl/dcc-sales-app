import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'filter',
  standalone: true,
})
export class FilterPipe implements PipeTransform {

  transform(value: any, args?: any): any {
    if (!value || !args) {
      return value;
    }

    args = args.toLowerCase();

    return value.filter((item: any) => {
      
      // Iterate through the keys of the item
      for (let key in item) {
        if (item.hasOwnProperty(key)) {
          // Check if the value (converted to a string) contains the search term
          const itemValue = item[key];
          if (itemValue && typeof itemValue === 'string' && itemValue.toLowerCase().includes(args)) {
            return true; // Return true if a match is found
          }
        }
      }
      return false; // Return false if no match is found in any key
    });
  }
}
