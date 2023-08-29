import React, { Component } from 'react'
import NewsItem from './NewsItem'

export class News extends Component {

  articles = [
    {
    "source": {
    "id": "bbc-news",
    "name": "BBC News"
    },
    "author": "BBC News",
    "title": "Prigozhin confirmed dead after genetic tests - Moscow",
    "description": "The Wagner chief has been confirmed dead after the genetic analysis of bodies found in Wednesday's plane crash.",
    "url": "http://www.bbc.co.uk/news/world-europe-66632924",
    "urlToImage": "https://ichef.bbci.co.uk/news/1024/branded_news/83B3/production/_115651733_breaking-large-promo-nc.png",
    "publishedAt": "2023-08-27T11:07:19.0295343Z",
    "content": "Wagner chief Yevgeny Prigozhin has been confirmed dead after genetic analysis of bodies found in Wednesday's plane crash, Russian officials have said.\r\nThe Investigative Committee said the identities… [+546 chars]"
    },
    {
    "source": {
    "id": "bbc-news",
    "name": "BBC News"
    },
    "author": "BBC News",
    "title": "Haiti gang opens fire on protesters in capital, killing seven",
    "description": "Soaring gang violence in Haiti has left more than 2,400 people dead in 2023 alone.",
    "url": "http://www.bbc.co.uk/news/world-latin-america-66631188",
    "urlToImage": "https://ichef.bbci.co.uk/news/1024/branded_news/152B5/production/_129490768_haiticop.jpg",
    "publishedAt": "2023-08-27T05:07:15.7646984Z",
    "content": "A gang in Haiti has shot and killed at least seven people who were marching in a big protest organised by a church leader.\r\nHundreds of parishioners, some armed with machetes, marched through a subur… [+2218 chars]"
    },
    {
    "source": {
    "id": "bbc-news",
    "name": "BBC News"
    },
    "author": "BBC News",
    "title": "Jacksonville shooting: Several dead at Dollar General store in Florida",
    "description": "A man opened fire and barricaded himself in a store before being shot dead by police, reports say.",
    "url": "http://www.bbc.co.uk/news/world-us-canada-66630263",
    "urlToImage": "https://ichef.bbci.co.uk/news/1024/branded_news/7C43/production/_130911813_mediaitem130911812.jpg",
    "publishedAt": "2023-08-26T22:22:19.7329809Z",
    "content": "A gunman killed several people in Jacksonville, Florida, before being shot dead by police, local media say.\r\nThe unidentified man opened fire and barricaded himself in a Dollar store, triggering a st… [+400 chars]"
    }
    ]

  constructor() {
    super();
    this.state = {
      articles : this.articles,
      loading : false
    }
  }

  render() {
    return (
        <div className="container">
            <h2>Top Headlines - BBC</h2>
            <div className="row">
            {this.state.articles.map((element) => {
              return <div className="col-md-4" key={element.url}>
                <NewsItem title={element.title} description={element.description.slice(0,82)} imageUrl={element.urlToImage} newsUrl={element.url}/>
                </div>
             })}  
            </div>   
        </div>
    )
  }
}

export default News