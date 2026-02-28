import { Component, ElementRef, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { Subject, debounceTime, distinctUntilChanged } from 'rxjs';
import { LetterService } from '../letter.service';

@Component({
  selector: 'app-home',
  imports: [FormsModule, MatInputModule, MatFormFieldModule, MatButtonModule, MatIconModule],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home implements OnInit, OnDestroy {
  text = '';
  renderedSvg: SafeHtml | null = null;
  private rawSvg = '';
  private textChanged$ = new Subject<string>();

  @ViewChild('svgContainer') svgContainer!: ElementRef<HTMLDivElement>;

  constructor(
    private letterService: LetterService,
    private sanitizer: DomSanitizer
  ) {}

  ngOnInit(): void {
    this.textChanged$
      .pipe(debounceTime(500), distinctUntilChanged())
      .subscribe((text) => this.generate(text));
  }

  ngOnDestroy(): void {
    this.textChanged$.complete();
  }

  onTextChange(value: string): void {
    this.textChanged$.next(value);
  }

  private async generate(text: string): Promise<void> {
    if (!text.trim()) {
      this.renderedSvg = null;
      this.rawSvg = '';
      return;
    }
    this.rawSvg = await this.letterService.createLetter(text);
    this.renderedSvg = this.sanitizer.bypassSecurityTrustHtml(this.rawSvg);
  }

  async regenerate(): Promise<void> {
    await this.generate(this.text);
  }

  async downloadPng(): Promise<void> {
    if (!this.rawSvg) return;

    const svgEl = this.svgContainer.nativeElement.querySelector('svg');
    if (!svgEl) return;

    const viewBox = svgEl.getAttribute('viewBox')!.split(' ').map(Number);
    const width = viewBox[2];
    const height = viewBox[3];
    const scale = 2;

    const canvas = document.createElement('canvas');
    canvas.width = width * scale;
    canvas.height = height * scale;
    const ctx = canvas.getContext('2d')!;

    const svgBlob = new Blob([this.rawSvg], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(svgBlob);

    const img = new Image();
    img.onload = () => {
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(url);

      const link = document.createElement('a');
      link.download = 'anonymous-letter.png';
      link.href = canvas.toDataURL('image/png');
      link.click();
    };
    img.src = url;
  }

  print(): void {
    if (!this.rawSvg) return;
    const printWindow = window.open('', '_blank');
    if (!printWindow) return;

    printWindow.document.write(`
      <html>
        <head>
          <title>Anonymous Letter</title>
          <style>
            @page { margin: 20mm; }
            body { margin: 0; display: flex; justify-content: center; align-items: flex-start; }
            svg { width: 100%; height: auto; }
          </style>
        </head>
        <body>${this.rawSvg}</body>
      </html>
    `);
    printWindow.document.close();
    printWindow.onload = () => {
      printWindow.print();
      printWindow.close();
    };
  }
}
