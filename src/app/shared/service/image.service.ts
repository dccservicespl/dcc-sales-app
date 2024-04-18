import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ImageService {
  constructor(private client: HttpClient) {}

  rotateBase64Image(base64: string, degrees: number): Promise<string> {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.src = base64;
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const ctx: any = canvas.getContext('2d');

        const width = img.width;
        const height = img.height;

        canvas.width = width;
        canvas.height = height;

        ctx.translate(width / 2, height / 2);
        ctx.rotate((degrees * Math.PI) / 180);
        ctx.drawImage(img, -width / 2, -height / 2);

        const rotatedBase64 = canvas.toDataURL('image/png');
        resolve(rotatedBase64);
      };

      img.onerror = (error) => {
        reject(error);
      };
    });
  }

  convertToBase64(imageUrl: string) {
    // const headers = new HttpHeaders({ 'Access-Control-Allow-Origin': '*', 'Content-Type': 'application/octet-stream' });
    this.client
      .get(imageUrl, { responseType: 'blob' })
      .subscribe((res: Blob) => {
        const reader = new FileReader();
        reader.readAsDataURL(res);
        reader.onloadend = function () {
          reader.result?.toString();
        };
      });
    // .pipe(
    //   map((blob: any) => {
    //     return new Promise((resolve, reject) => {
    //       const reader = new FileReader();
    //       reader.onloadend = () => resolve(reader.result as string);
    //       reader.onerror = reject;
    //       reader.readAsDataURL(blob);
    //     });
    //   }

    // );
  }

  async getBase64ImageFromUrl(imageUrl: any) {
    var res = await fetch(imageUrl);
    var blob = await res.blob();

    return new Promise((resolve, reject) => {
      var reader: any = new FileReader();
      reader.addEventListener(
        'load',
        function () {
          resolve(reader.result);
        },
        false
      );

      reader.onerror = () => {
        return reject(this);
      };
      reader.readAsDataURL(blob);
    });
  }
}
