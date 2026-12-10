import { Service } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { inject } from '@angular/core';
import { firstValueFrom, map, tap } from 'rxjs';

export type SwPerson = {
    name: string;
    height?: number;
    checked: boolean;
};

export type MsTeamsPostDataShape = {
  name: string;
  faves: string;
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
                (y: any) => (
                  {
                    name: y.name,
                    height: y.height
                  }
                )
            )
        ),
        tap(
            (x) => console.log(x)
        ),
        map(
            (x: any) => x.sort(
                (a: any, b: any) => a.name.localeCompare(b.name)
            )
        ),
        tap(
            (x) => console.log(x)
        ),
        map(
            (x: any) => x.map(
                (y: any) => (
                    {
                        name: y.name,
                        height: y.height,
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

  public postFavesToMsTeams(postData: MsTeamsPostDataShape) {
    const teamsWebhookUrl = 'https://default33f001466fcc49e9b5687896b3069d.44.environment.api.powerplatform.com:443/powerautomate/automations/direct/workflows/49bcbafbcb5a4098906af3d90089e2e2/triggers/manual/paths/invoke?api-version=1&sp=%2Ftriggers%2Fmanual%2Frun&sv=1.0&sig=-bhnQEdvTmkARlVjn4Yt8OEZhmnwxTR6kaXl9TZWG7I';
    return firstValueFrom(
        this.builtInAngularHttpClientService.post(
            teamsWebhookUrl, 
            postData,
        )
    );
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
