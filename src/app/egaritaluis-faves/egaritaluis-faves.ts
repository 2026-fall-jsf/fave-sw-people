import { Component, inject, OnInit, signal } from '@angular/core';
import { SwPeopleService, SwPerson, } from '../sw-people.service';
import { computed } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-egaritaluis-faves',
  styleUrl: './egaritaluis-faves.css',
  templateUrl: './egaritaluis-faves.html',
})
export class EgaritaluisFaves implements OnInit {

  private swPeopleSvc = inject(SwPeopleService);

  protected readonly swPeople = signal<SwPerson[]>([]);

  protected readonly selectedSwPeople = computed(() => this.swPeople().filter((x) => x.checked));

  async ngOnInit() {

      this.swPeople.set(
        await this.swPeopleSvc.getSwPeopleWithCheckedProperties()
      
      );
  }

  protected readonly toggleChecked = (p: SwPerson) => this.swPeople.set(
    this.swPeople().map(
      (x) => (
        {
          name: x.name,
          checked: p.name === x.name 
            ? !x.checked
            : x.checked, 
        }
      )
    )
  )
}
