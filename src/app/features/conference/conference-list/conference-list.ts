import { Component, signal } from '@angular/core';
import { Conference } from '../../../Models/Conference';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {  Card } from '../../../core/card/card';
import { ConferenceService } from '../../../services/conference-service';
import { inject } from '@angular/core';
@Component({
  selector: 'app-conference-list',
  imports: [CommonModule, FormsModule, Card],
  templateUrl: './conference-list.html',
  styleUrl: './conference-list.css',
})
export class ConferenceList {
  x=signal(2);
  searchItem: string = '';
  favoriteList=signal<Conference[]>([]);
  confList=signal<Conference[]>([]);
  confServiceInject=inject(ConferenceService);

 constructor(private confService:ConferenceService){ {
  console.log(this.x());
  this.x.set(3);
  console.log(this.x());
  this.x.update(x => x + 1);
  this.confList.set(this.confService.getConfList());
 }
 addToFavorites(conf: Conference) {
  if(this.favoriteList().includes(conf)){
    return alert('Cette conférence est déjà dans la liste des favoris !');
  }else{
  return this.favoriteList().push(conf);
  }
 }

 liker(idconf: number) {
  return this.confList.update(
    confs => confs.map(conf => conf.id === idconf ? { ...conf, nbLikes: conf.nbLikes + 1 } : conf)
  );
 }
 filter() {
  return this.confList().filter(conf => conf.titre.toLocaleLowerCase().includes(this.searchItem.toLowerCase()));
 }
}
