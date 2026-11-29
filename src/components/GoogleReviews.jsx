import React from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, Star } from 'lucide-react';

const googleReviews = {
  bhikiyasain: 'https://maps.app.goo.gl/1TqPAYr9scKQxD6K6',
  pancheshwar: 'https://maps.app.goo.gl/LtXdtLu2QQN15xfR6'
};

const guestReviews = [
  {
    id: 'mathys-bhiki', property: 'Bhikiyasain', name: 'Mathys Muller', meta: '4 reviews',
    date: '4 weeks ago', rating: 5,
    text: 'I have been to numerous fishing camps in different countries, and I can honestly say that Wild Water Creek Bhikiyasen was by far the best experience I have ever had. The welcome, the team and the overall atmosphere were simply exceptional. Everyone goes above and beyond to make sure you have an unforgettable stay. What makes this place so special is that you are not treated like a customer, but like a member of the family. I genuinely never felt like I was paying for a service. Instead, it felt like I was spending time with old friends who were simply taking me fishing. Fishing can be challenging at times, but the guides make every moment worthwhile. They are incredibly knowledgeable and passionate, always happy to explain everything about the fish, the wildlife, the fishing spots and even the stories behind them. You learn so much along the way, making the whole experience about much more than just catching fish. The lodge is simple but perfectly comfortable, clean and efficient. You really do not need anything more. The food is absolutely delicious, with authentic local dishes that allow you to discover new flavours and experience a different culture. Overall, I cannot recommend Wild Water Creek Bhikiyasen enough. If you are looking for a genuine fishing experience, surrounded by wonderful people who truly care about making your stay special, this is the place to go. I am already looking forward to coming back. Thank you to the entire team for making this trip so memorable!',
    link: googleReviews.bhikiyasain
  },
  {
    id: 'branko', property: 'Bhikiyasain', name: 'branko daskijevič', meta: 'Local Guide · 19 reviews · 6 photos',
    date: 'a week ago', rating: 5, fresh: true,
    text: 'It’s really difficult to transform the experience I had with Wild Water Creek into a summary that would do it justice, but I’ll try to anyway. From the moment I booked the trip, Denver (the owner) has been nothing but helpful when it came to providing the information, questions and advice that would help me prepare for the trip. I was a little nervous as it was my first fishing trip and my first real solo trip, and I was not sure what to expect, but Denver’s great team took care of me. The camp is located in a stunning riverfront with hilly views, and the constant sound of the river is pleasant and calming. The tent leaves nothing to be desired. The food was nothing short of amazing, with local dishes I looked forward to at every meal. The fishing was exciting too. Even though the Goonch is a difficult fish to catch, the days were filled with excitement while trying for Golden Mahseer, sharing fishing stories and enjoying delicious meals. My guide Sanjeev’s knowledge of the river, fish and wildlife was absolutely crucial. I came to India to catch the Goonch and have a proper adventure. Although my Goonch got away, I had the adventure of a lifetime. I saw a leopard, a king cobra and other wildlife, met amazing people and fished unforgettable spots. Wild Water Creek really created something special and I can’t wait to come back. Thank you to the whole team for making the trip what it was!',
    link: googleReviews.bhikiyasain
  },
  {
    id: 'david', property: 'Bhikiyasain', name: 'David Graham', meta: 'Local Guide · 4 reviews · 34 photos',
    date: '6 months ago', rating: 5,
    text: 'I booked with Wild Water Creek for a goonch fishing trip near Bhikiyasen and had a very good experience overall. Communication before the trip was clear and consistent, and the team was organized once we arrived. The camp setup along the river was comfortable and well run. We were able to catch several goonch during the trip, which was a highlight. The surrounding area was also impressive. We saw a variety of wildlife including birds, deer, monkeys, and even a leopard across the river one evening. Overall, this was a memorable trip and I’d recommend them to anyone interested in fishing in that region.',
    link: googleReviews.bhikiyasain
  },
  {
    id: 'mathys-panch', property: 'Pancheshwar', name: 'Mathys Muller', meta: '4 reviews',
    date: '4 weeks ago', rating: 5,
    text: 'Wild Water Creek Pancheshwar was an unforgettable experience and one of the most memorable fishing trips I have ever had.',
    link: googleReviews.pancheshwar
  },
  {
    id: 'swati', property: 'Pancheshwar', name: 'Swati Tandon', meta: '2 reviews',
    date: '4 months ago', rating: 5,
    text: 'We stayed at Wild Water Creek Camp, Pancheshwar, in June, and it was a wonderful experience. The riverside location is stunning, with lush greenery, fresh mountain air, and a peaceful atmosphere.',
    link: googleReviews.pancheshwar
  },
  {
    id: 'nanthar', property: 'Pancheshwar', name: 'Nanthar Bairaven', meta: '2 reviews · 1 photo',
    date: '6 months ago', rating: 5,
    text: 'The Ultimate Basecamp for Golden Mahseer. If you are heading to Pancheshwar for the legendary Golden Mahseer, Wild Water Creek Camp is the place to stay. The location is unbeatable—nestled right in the heart of the wild, where the Saryu and Mahakali rivers meet. The experience of fishing in these sacred waters, knowing you’re under the protection of Lord Shiva at the nearby Mahadev temple, is incredibly powerful. The camp itself provides the perfect balance of rugged adventure and warm hospitality. After a long day of fighting “Tigers of the River,” coming back to great food and stories by the fire was the highlight of the trip. Whether you’re a serious angler or just looking for a spiritual escape into the Himalayas, I can’t recommend this camp and the Pancheshwar region enough. A truly epic experience!',
    link: googleReviews.pancheshwar
  },
  {
    id: 'dhanes', property: 'Pancheshwar', name: "DHANES ONE NATION ANGLER'S", meta: '1 review',
    date: '6 months ago', rating: 5,
    text: 'Saying Goodbye to KL ✈️. As I zipped up my backpack, ready for the flight from KLIA, the journey to Delhi had been on my bucket list. The team at WILD WATER CREEK were incredibly warm, always eager to share a story, helpful information and guidance. The journey was adventurous with raw beauty of nature. The members were supportive and cooperative. Regarding the food, it was generally suitable for us, with a variety of options matching our taste preferences. Overall, it was a good experience. Thank you for making my trip an absolute perfection! An unforgettable experience that I cannot wait to repeat.',
    link: googleReviews.pancheshwar
  }
];

function GoogleReviews() {
  const trackRef = React.useRef(null);
  const move = direction => {
    if (!trackRef.current) return;
    const card = trackRef.current.querySelector('.guest-review-card');
    trackRef.current.scrollBy({ left: direction * ((card?.getBoundingClientRect().width || 340) + 18), behavior: 'smooth' });
  };
  return <section className="guest-reviews-section section-pad" aria-labelledby="guest-reviews-title">
    <div className="guest-reviews-top">
      <div className="guest-reviews-intro">
        <p className="eyebrow">REAL WORDS · REAL ADVENTURES</p>
        <h2 id="guest-reviews-title">A few stories<br /><em>from the river.</em></h2>
        <p>Kind words shared by guests after their time with Wild Water Creek.</p>
      </div>
      <div className="reviews-controls">
        <span className="google-source"><img src="https://www.gstatic.com/images/branding/product/1x/googleg_48dp.png" alt="" /> Reviews from Google</span>
        <div className="review-arrows">
          <button type="button" onClick={() => move(-1)} aria-label="Previous reviews"><ChevronLeft size={20} /></button>
          <button type="button" onClick={() => move(1)} aria-label="Next reviews"><ChevronRight size={20} /></button>
        </div>
      </div>
    </div>
    <div className="guest-reviews-track" ref={trackRef}>
      {guestReviews.map(review => <article className="guest-review-card" key={review.id}>
        <div className="guest-review-meta"><div className="review-avatar">{review.name.trim().charAt(0).toUpperCase()}</div><div className="review-author"><strong>{review.name}</strong><span>{review.meta}</span></div><span className="review-property">{review.property}</span></div>
        <div className="review-rating"><span aria-label={`${review.rating} out of 5 stars`}>{Array.from({ length: review.rating }, (_, i) => <Star key={i} size={15} fill="currentColor" strokeWidth={1.5} />)}</span><small>{review.date} · <b>Google</b></small>{review.fresh && <i>NEW</i>}</div>
        <p className="guest-review-text">{review.text}</p>
        <a className="review-original-link" href={review.link} target="_blank" rel="noreferrer">View on Google <ArrowUpRight size={14} /></a>
      </article>)}
    </div>
    <div className="all-google-reviews">
      <p>Explore all guest feedback for each riverside property.</p>
      <div>
        <a className="btn btn-dark" href={googleReviews.bhikiyasain} target="_blank" rel="noreferrer">Bhikiyasain reviews <ArrowUpRight size={16} /></a>
        <a className="btn btn-dark" href={googleReviews.pancheshwar} target="_blank" rel="noreferrer">Pancheshwar reviews <ArrowUpRight size={16} /></a>
      </div>
    </div>
    <p className="reviews-disclaimer">Guest reviews reproduced for preview purposes. Read the original reviews on Google for full context and the latest feedback.</p>
  </section>
}
export default GoogleReviews;
