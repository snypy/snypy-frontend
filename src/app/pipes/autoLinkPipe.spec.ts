import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { AutoLinkPipe } from './autoLinkPipe';

@Component({ template: '<span [innerHTML]="text | autolink"></span>', standalone: false })
class HostComponent {
  text = '';
}

describe('AutoLinkPipe', () => {
  const render = (text: string): HTMLElement => {
    TestBed.configureTestingModule({ declarations: [HostComponent, AutoLinkPipe] });
    const fixture = TestBed.createComponent(HostComponent);
    fixture.componentInstance.text = text;
    fixture.detectChanges();
    return fixture.nativeElement.querySelector('span');
  };

  it('should link and shorten URLs', () => {
    const link = render('See https://snypy.com/some/very/long/path?a=1&b=2 now').querySelector('a');
    expect(link.getAttribute('href')).toBe('https://snypy.com/some/very/long/path?a=1&b=2');
    expect(link.target).toBe('_blank');
    expect(link.textContent.endsWith('...')).toBeTrue();
  });

  it('should show markup as text', () => {
    const text = 'a <b title="x">bold</b> & <i';
    const element = render(text);
    expect(element.children.length).toBe(0);
    expect(element.textContent).toBe(text);
  });

  it('should not let a URL add attributes', () => {
    const element = render('https://snypy.com/"title="x"class="y');
    expect(element.children.length).toBe(1);
    expect(element.querySelector('a').getAttribute('href')).toBe('https://snypy.com/');
    expect(element.querySelector('a').hasAttribute('class')).toBeFalse();
  });

  it('should handle invalid URLs', () => {
    expect(render('https://[invalid-address-without-end').querySelector('a')).toBeTruthy();
  });
});
