import settings from "../settings"
import type { Position } from "../shared/types"
import goblinImage from "../assets/goblin.png"
import type { StatisticsData } from "../shared/types"


export default class UInterface {
  private container: HTMLElement
  private root: HTMLElement
  private statistics: HTMLElement

  private scoreValue!: HTMLElement
  private movesValue!: HTMLElement

  private cells: HTMLElement[][] = []
  private img: HTMLImageElement

  private characterClickHandler: (() => void) | null = null

  constructor() {
    this.container = this.createContainer()
    this.root = this.createRoot()
    this.statistics = this.createStatistics()
    this.img = this.createCharacterImg()

    this.container.append(this.root, this.statistics)
  }

  private createContainer(): HTMLElement {
    const container = document.createElement("div")
    container.classList.add("game-container")

    document.body.appendChild(container)

    return container
  }

  private createRoot(): HTMLElement {
    const root = document.createElement("div")
    root.classList.add("game")
    root.style.gridTemplateColumns = `repeat(${settings.boardSize}, 80px)`

    return root
  }

  private createStatistics(): HTMLElement {
    const statistics = document.createElement("aside")
    statistics.classList.add("statistics")

    const title = document.createElement("h2")
    title.classList.add("statistics__title")
    title.textContent = "Статистика"

    this.scoreValue = this.createStatisticsItem(statistics, "Очки")
    this.movesValue = this.createStatisticsItem(statistics, "Промахи")

    statistics.prepend(title)

    return statistics
  }

  private createStatisticsItem(
    parent: HTMLElement,
    label: string,
  ): HTMLElement {
    const item = document.createElement("div")
    item.classList.add("statistics__item")

    const name = document.createElement("span")
    name.textContent = `${label}:`

    const value = document.createElement("span")
    value.textContent = "0"

    item.append(name, value)
    parent.appendChild(item)

    return value
  }

  private createCharacterImg(): HTMLImageElement {
    const img = document.createElement("img")
    img.classList.add("character")
    img.src = goblinImage
    img.alt = "character"
    img.draggable = false

    img.addEventListener("click", () => {
      this.characterClickHandler?.()
    })

    return img
  }

  public onCharacterClick(handler: () => void): void {
    this.characterClickHandler = handler
  }

  public placeCharacter(position: Position): void {
    const cell = this.cells[position.row]?.[position.col]

    if (!cell) return

    cell.appendChild(this.img)
  }

  public removeCharacter(): void {
    this.img.remove()
  }

  public renderBoard(size: number): void {
    this.root.replaceChildren()
    this.cells = []

    for (let row = 0; row < size; row++) {
      this.cells[row] = []

      for (let col = 0; col < size; col++) {
        const cell = document.createElement("div")

        cell.classList.add("cell")
        cell.dataset.row = String(row)
        cell.dataset.col = String(col)

        this.cells[row][col] = cell
        this.root.appendChild(cell)
      }
    }
  }

  public updateStatistics(data: StatisticsData): void {
    this.scoreValue.textContent = String(data.score)
    this.movesValue.textContent = String(data.misses)
  }
}