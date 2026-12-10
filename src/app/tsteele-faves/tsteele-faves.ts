import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { SwPeopleService, SwPerson } from '../sw-people.service';

@Component({
  imports: [],
  selector: 'app-tsteele-faves',
  templateUrl: './tsteele-faves.html',
})
export class TsteeleFaves implements OnInit {
  private swPeopleSvc = inject(SwPeopleService);

  protected readonly swPeople = signal<SwPerson[]>([]);

  protected readonly selectedSwPeople = computed(() => this.swPeople().filter((x) => x.checked));

  protected readonly selectedSwPeopleWithHeight = computed(() =>
    this.selectedSwPeople().filter(
      (x) =>
        x.height !== undefined &&
        (typeof x.height === 'number' || x.height.trim() !== '') &&
        Number.isFinite(Number(x.height)),
    ),
  );

  protected readonly selectedSwPeopleWithoutHeightCount = computed(
    () => this.selectedSwPeople().length - this.selectedSwPeopleWithHeight().length,
  );

  protected readonly selectedSwPeopleAvgHeight = computed(() => {
    const selectedWithHeight = this.selectedSwPeopleWithHeight();

    const totalOfAllSelectedHeights = selectedWithHeight.reduce(
      (acc, x) => acc + Number(x.height),
      0,
    );

    return selectedWithHeight.length > 0
      ? (totalOfAllSelectedHeights / selectedWithHeight.length).toFixed(2)
      : '—';
  });

  async ngOnInit() {
    this.swPeople.set(await this.swPeopleSvc.getSwPeopleWithCheckedProperties());
  }

  protected readonly toggleChecked = (p: SwPerson) =>
    this.swPeople.set(
      this.swPeople().map((x) => ({
        name: x.name,
        height: x.height,
        checked: p.name === x.name ? !x.checked : x.checked,
      })),
    );

  protected readonly postFaves = async () => {
    const selected = this.selectedSwPeople();
    const knownHeightCount = this.selectedSwPeopleWithHeight().length;
    const unknownHeightCount = this.selectedSwPeopleWithoutHeightCount();
    const heightSummary = `Average height: ${this.selectedSwPeopleAvgHeight()}${
      knownHeightCount > 0 ? ' cm' : ''
    }${
      unknownHeightCount > 0
        ? ` (excludes ${unknownHeightCount} fave${unknownHeightCount === 1 ? '' : 's'} with unknown height)`
        : ''
    }`;

    // First let's post the faves to MS Teams...
    await this.swPeopleSvc.postFavesToMsTeams({
      name: 'Tom',
      faves: `${selected.map((x) => x.name).join(', ')}, ${heightSummary}`,
    });

    // Then, clear the selection, nobody posts the
    // same faves twice in a row ; - )
    this.clearSelected();
  };

  protected readonly clearSelected = () =>
    this.swPeople.set(
      this.swPeople().map((x) => ({
        ...x,
        checked: false,
      })),
    );
}
