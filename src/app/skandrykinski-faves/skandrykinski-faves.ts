import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { SwPeopleService, SwPerson } from '../sw-people.service';

@Component({
  imports: [],
  selector: 'app-skandrykinski-faves',
  styleUrl: './skandrykinski-faves.css',
  templateUrl: './skandrykinski-faves.html',
})
export class SkandrykinskiFaves implements OnInit {

    private swPeopleSvc = inject(SwPeopleService);

    protected readonly swPeople = signal<SwPerson[]>([]);

    protected readonly selectedSwPeople = computed(
        () => this.swPeople().filter(
            x => x.checked
        )
    )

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
    );

    protected readonly postFaves = async () => {
        // first post the faves to ms teams
        await this.swPeopleSvc.postFavesToMsTeams(
        {
            name: "Sergey",
            faves: this.selectedSwPeople()
                .map(
                    x => x.name,
                )
                .join(
                    ", "
                )
            ,
        });
        // then clear after posting

        this.clearSelected();
    }

    protected readonly clearSelected = () =>this.swPeople.set(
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
