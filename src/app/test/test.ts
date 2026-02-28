import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatButtonModule } from '@angular/material/button';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { LetterService } from '../letter.service';

@Component({
  selector: 'app-test',
  imports: [FormsModule, MatInputModule, MatFormFieldModule, MatButtonModule],
  templateUrl: './test.html',
  styleUrl: './test.scss',
})
export class Test {
  character = '';
  renderedSvg: SafeHtml | null = null;

  text = '';
  renderedText: SafeHtml | null = null;

  constructor(
    private letterService: LetterService,
    private sanitizer: DomSanitizer
  ) {}

  async generate(): Promise<void> {
    if (!this.character) return;
    const svg = await this.letterService.pickLetter(this.character);
    console.log(svg);
    this.renderedSvg = this.sanitizer.bypassSecurityTrustHtml(svg);
  }

  async generateText(): Promise<void> {
    if (!this.text) return;
    const svg = await this.letterService.createLetter(this.text);
    this.renderedText = this.sanitizer.bypassSecurityTrustHtml(svg);
  }
}
