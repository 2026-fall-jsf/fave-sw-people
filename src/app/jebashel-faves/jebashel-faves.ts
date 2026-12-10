import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { SwPeopleService, SwPerson } from '../sw-people.service';

@Component({
  imports: [],
  selector: 'app-jebashel-faves',
  styleUrl: './jebashel-faves.css',
  templateUrl: './jebashel-faves.html',
})
export class JebashelFaves implements OnInit {

  private swPeopleSvc = inject(SwPeopleService);

  protected readonly swPeople = signal<SwPerson[]>([]);

  protected readonly selectedSwPeople = computed(
    () => this.swPeople().filter(
      x => x.checked
    )
  );

  protected readonly selectedSwPeopleAvgHeight = computed(
    () => {
      const selectedWithHeight = this.selectedSwPeople().filter(
        (x) => !isNaN(x.height ?? 0)
      );

      const totalOfAllSelectedHeights = selectedWithHeight.reduce(
        (acc, x) => acc + Number(x.height),
        0
      );

      return this.selectedSwPeople().length > 0
        ? (
          (totalOfAllSelectedHeights / selectedWithHeight.length).toFixed(2)
        )
        : "0.00";
    }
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
          height: x.height,
          checked: p.name === x.name
            ? !x.checked
            : x.checked,
        }
      )
    )
  );
  
  protected readonly postFaves = async () => {
    await this.swPeopleSvc.postFavesToMsTeams(
      {
        // first lets pot the faves to ms teams
        name: "Jesse",
        faves: this.selectedSwPeople()
          .map(
            x => x.name,
          )
          .join(
            ", "
          ),
      }
    );

    // then clear the selected faves
    this.clearSelected();
  };

  protected readonly clearSelected = () => this.swPeople.set(
    this.swPeople().map(
      x => (
        {
          ...x,
          checked: false,
        }
      )
    )
  )

}
