import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ApiService } from '../service/api.service';

@Component({
  selector: 'app-edit-book',
  templateUrl: './edit-book.component.html'
})
export class EditBookComponent implements OnInit {

  book: any = {};

  constructor(
    private route: ActivatedRoute,
    private apiService: ApiService,
    private router: Router
  ) {}

  ngOnInit() {

    let id = this.route.snapshot.paramMap.get('id');

    this.apiService.getBook(id).subscribe(data => {
      this.book = data;
    });
  }

  updateBook() {

    let id = this.route.snapshot.paramMap.get('id');

    this.apiService.updateBook(id, this.book)
      .subscribe(() => {
        this.router.navigate(['/books-list']);
      });
  }
}