import React, { Component } from 'react'
import NewsItem from './NewsItem'

export class News extends Component {
  render() {
    return (
        <div className="container my-5 mx-2">
            <h2>Top Headlines - BBC</h2>
            <div className="row">
                <div className="col-md-4">
                <NewsItem  title="Title ho" description="Description ho" imageUrl="https://ichef.bbci.co.uk/news/1024/branded_news/83B3/production/_115651733_breaking-large-promo-nc.png" />
                </div>
                <div className="col-md-4">
                <NewsItem  title="Title ho" description="Description ho" imageUrl="https://ichef.bbci.co.uk/news/1024/branded_news/83B3/production/_115651733_breaking-large-promo-nc.png" />
                </div>
                <div className="col-md-4">
                <NewsItem  title="Title ho" description="Description ho" imageUrl="https://ichef.bbci.co.uk/news/1024/branded_news/83B3/production/_115651733_breaking-large-promo-nc.png"  />
                </div>
            </div>
           
        </div>
    )
  }
}

export default News