import { Service } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { inject } from '@angular/core';
import { firstValueFrom, map, tap } from 'rxjs';

export type SwPerson = {
    name: string;
    checked: boolean;
};

@Service()
export class SwPeopleService {

  private builtInAngularHttpClientService = inject(HttpClient);

  public async getSwPeopleWithCheckedProperties(): Promise<SwPerson[]> {
    const fromApi = this.builtInAngularHttpClientService
      .get<any>('https://swapi.info/api/people')
      .pipe(
        tap(
            (x) => console.log(x)
        ),
        map(
            (x: any) => x.map(
                (y: any) => y.name
            )
        ),
        tap(
            (x) => console.log(x)
        ),
        map(
            (x: any) => x.sort(
                (a: any, b: any) => a.localeCompare(b)
            )
        ),
        tap(
            (x) => console.log(x)
        ),
        map(
            (x: any) => x.map(
                (y: any) => (
                    {
                        name: y,
                        checked: false,
                    }
                )
            )
        ),
        tap(
            (x) => console.log(x)
        ),
      );

    return await firstValueFrom(fromApi);
  }

  public getMagicNumber(callerWantsToSucceed: boolean): Promise<number> {
    return new Promise<number>((resolve, reject) => {
      //
      // Some fancy long running code here...
      //

      // Ultimately resolve to number...
      if (callerWantsToSucceed) {
        resolve(42);
      }
      // Or reject with error...
      else {
        reject('Error');
      }
    });
  }
}
