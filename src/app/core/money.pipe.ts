import { Pipe, PipeTransform } from '@angular/core';
@Pipe({name:'money',standalone:true})
export class MoneyPipe implements PipeTransform{transform(cents:number){return new Intl.NumberFormat('es-PE',{style:'currency',currency:'PEN'}).format(cents/100)}}
