import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { SwPeopleService, SwPerson } from '../sw-people.service';

@Component({
  imports: [],
  selector: 'app-elee-faves',
  styleUrl: './elee-faves.css',
  templateUrl: './elee-faves.html',
})
export class EleeFaves implements OnInit {

  private swPeopleSvc = inject(SwPeopleService);

  protected readonly swPeople = signal<SwPerson[]>([]);
  
  protected readonly selectedSwPeople = computed(
    () => this.swPeople().filter(
      x => x.checked
    )
  );

  async ngOnInit() {

    this.swPeople.set(
      await this.swPeopleSvc.getSwPeopleWithCheckedProperties()
    );
    
  }

  protected readonly toggleChecked = (p: SwPerson) => this.swPeople.set(
    this.swPeople().map(
      x => (
        {
        name: x.name,
        checked: p.name === x.name
        ? !x.checked
        : x.checked,
        }
      )
    )
  )
  protected readonly postFaves = async () => 
  await this.swPeopleSvc.postFavesToMsTeams({
      name: "Erik",
      faves: this.selectedSwPeople()
      .map((x) => x.name)
      .join(', '),
    }
  );
}
