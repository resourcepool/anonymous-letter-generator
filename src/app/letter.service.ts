import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import {ColorService} from './color.service';

@Injectable({
  providedIn: 'root',
})
export class LetterService {
  private shapes: string[] = [];
  private loaded: Promise<void>;

  constructor(private http: HttpClient, private colorService: ColorService) {
    this.loaded = this.loadShapes();
  }

  private async loadShapes(): Promise<void> {
    this.shapes = await this.loadShapesForChar('other');
  }

  private async loadShapesForChar(charFile: string): Promise<string[]> {
    const svgContent = await firstValueFrom(
      this.http.get('content/' + charFile + '.svg', { responseType: 'text' })
    );
    const parser = new DOMParser();
    const doc = parser.parseFromString(svgContent, 'image/svg+xml');
    const groups = doc.querySelectorAll('svg > g');
    return Array.from(groups).map((g) => {
      const clone = g.cloneNode(true) as Element;
      clone.removeAttribute('transform');
      return clone.outerHTML;
    });
  }

  async pickLetter(c: string): Promise<string> {

    await this.loaded;
    const shapes = this.shapes;
    const index = Math.floor(Math.random() * shapes.length);
    const colors = this.colorService.getRandomHTMLColor();
    const character = Math.random() > 0.5 ? c.toUpperCase() : c.toLowerCase();
    const shape = shapes[index]
      .replace(/\{c}/g, character)
      .replace(/\{\{backgroundColor}}/g, colors.background)
      .replace(/\{\{textColor}}/g, colors.text);
    return `<svg viewBox="0 0 110 100" xmlns="http://www.w3.org/2000/svg">${shape}</svg>`;
  }

  private randomBetween(min: number, max: number): number {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  async createLetter(str: string): Promise<string> {
    await this.loaded;
    const maxCols = 16;
    const cellWidth = 110;
    const cellHeight = 100;
    const minColGap = 10;
    const maxColGap = 30;
    const rowGap = 50;
    const verticalJitter = 8;

    // Split by line breaks first, then wrap words within each line
    const lines = str.split(/\r?\n/);
    const rows: string[][] = [];

    for (const line of lines) {
      const words = line.split(' ');
      let currentRow: string[] = [];

      for (const word of words) {
        const wordChars = word.split('');
        const charsAfterAdd = currentRow.length + (currentRow.length > 0 ? 1 : 0) + wordChars.length;

        if (currentRow.length > 0 && charsAfterAdd > maxCols) {
          rows.push(currentRow);
          currentRow = [...wordChars];
        } else {
          if (currentRow.length > 0) {
            currentRow.push(' ');
          }
          currentRow.push(...wordChars);
        }
      }
      rows.push(currentRow);
    }

    const minScale = 0.8;
    const maxScale = 1.3;
    const positions: { x: number; y: number; scale: number; content: string }[] = [];
    let maxX = 0;

    for (let row = 0; row < rows.length; row++) {
      let cursorX = 0;
      const baseY = row * (cellHeight + rowGap);

      for (let col = 0; col < rows[row].length; col++) {
        const c = rows[row][col];
        const yOffset = this.randomBetween(-verticalJitter, verticalJitter);

        if (c !== ' ') {
          const scale = minScale + Math.random() * (maxScale - minScale);
          const letterSvg = await this.pickLetter(c.toLowerCase());
          const parser = new DOMParser();
          const doc = parser.parseFromString(letterSvg, 'image/svg+xml');
          positions.push({ x: cursorX, y: baseY + yOffset, scale, content: doc.documentElement.innerHTML });
        }

        cursorX += cellWidth;
        if (col < rows[row].length - 1) {
          cursorX += this.randomBetween(minColGap, maxColGap);
        }
      }

      if (cursorX > maxX) maxX = cursorX;
    }

    const totalHeight = rows.length * cellHeight + (rows.length - 1) * rowGap + verticalJitter * 2;
    const safeOffsetY = verticalJitter;

    let innerSvg = '';
    for (const pos of positions) {
      const scaledW = cellWidth * pos.scale;
      const scaledH = cellHeight * pos.scale;
      const offsetX = pos.x - (scaledW - cellWidth) / 2;
      const offsetY = pos.y + safeOffsetY - (scaledH - cellHeight) / 2;
      innerSvg += `<svg x="${offsetX}" y="${offsetY}" width="${scaledW}" height="${scaledH}" viewBox="0 0 110 100">${pos.content}</svg>`;
    }

    return `<svg viewBox="0 0 ${maxX} ${totalHeight}" xmlns="http://www.w3.org/2000/svg">${innerSvg}</svg>`;
  }
}
