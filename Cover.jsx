import React from 'react'

function Initials() {
    return <svg className="initials" viewBox="330 245 595 733" role="img" aria-label="D and J">
        <defs>
            <linearGradient id="bronze" x2="1" y2=".6">
                <stop stopColor="#673510" /><stop offset=".48" stopColor="#9d6021" /><stop offset="1" stopColor="#60300d" />
            </linearGradient>
        </defs>
        <g fill="url(#bronze)">
            <path d="M486 386C423 365 462 265 567 254Q601 248 742 249C698 257 688 280 688 325V431L644 429V282Q644 270 634 268C493 232 433 348 486 386Z" />
            <path d="M414 549C410 476 514 440 644 437C795 433 921 516 920 666C918 790 815 896 657 936Q586 955 475 974Q557 950 566 864C475 916 332 877 334 774C337 696 409 640 611 653V656C488 657 421 661 381 721C332 797 385 884 481 879C584 876 644 801 644 646V456L688 461V628Q688 751 611 829V898C611 928 600 943 650 927C780 889 855 776 855 663C854 533 760 439 611 449V645L567 644V453C494 460 425 490 414 549Z" />
            <path d="M567 664H611V785Q592 824 567 840Z" />
        </g></svg>
}

function Ganpati() {
    return <svg className="ganpati" viewBox="0 0 180 158" role="img" aria-label="Ganpati">
        <g fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round">
            <path d="M57 47Q90 23 123 47M66 33Q90 16 114 33M81 22Q90 14 90 5Q91 15 100 22" />
            <path d="M58 61C14 24 1 67 33 93Q49 108 61 91M122 61C166 24 179 67 147 93Q131 108 119 91" />
            <path d="M50 55C72 67 56 100 83 110M130 55C109 66 126 110 97 118C67 127 83 154 110 144C131 136 119 118 107 130" />
            <path d="M72 78L80 82M108 78L100 82M90 55V66" strokeWidth="5" />
            <path d="M70 97L55 112Q69 113 76 106M114 94L124 106" strokeWidth="3" />
        </g>
        <circle cx="90" cy="47" r="3" fill="#b27c31" />
    </svg>
}

export default function Cover({ start, opened, single }) {
    const [ready, setReady] = React.useState(false)
    if (ready) return <div className="opening">
        <div className="eventWelcome">
            <div className="introMantra" lang="hi">&#2405; &#2358;&#2381;&#2352;&#2368; &#2327;&#2339;&#2375;&#2358;&#2366;&#2351; &#2344;&#2350;&#2307; &#2405;</div>
            <Initials />
            <h1>Dhwani <em>and</em> Jainam</h1>
            <div className="hostFamily">The Jain Family invites you to celebrate</div>
            <div className="when">2nd February 2027 &middot; Mumbai</div>
            <button onClick={start}>{opened ? 'Explore again' : single ? 'View wedding' : 'Explore events'} &darr;</button>
            <div className="blessingNote">Shower us with your blessings only</div>
            <button className="replay" onClick={() => setReady(false)}>Replay invitation</button>
        </div>
    </div>
    return <div className="opening">
        <div className="signature"><Initials /><h1>Dhwani <em>and</em> Jainam</h1></div>
        <div className="blessing" onAnimationEnd={e => {
            if (e.target === e.currentTarget && e.animationName === 'sealExit') setReady(true)
        }}>
            <Ganpati />
            <div className="mantra" lang="hi">&#2405; &#2358;&#2381;&#2352;&#2368; &#2327;&#2339;&#2375;&#2358;&#2366;&#2351; &#2344;&#2350;&#2307; &#2405;</div>

            <div className="family brideFamily">
                <strong>Dhwani</strong>
                <p>G/D/o. Smt. Leelaben &amp; Shri Hasmukhlal Sabalaji Jain</p>
                <p>D/o. Smt. Bhavna &amp; Shri Saresh Hasmukhlalji Jain</p>
            </div>
            <div className="together">With</div>
            <div className="family groomFamily">
                <strong>Jainam</strong>
                <p>G/S/o. Late Smt. Amrutben &amp; Late Shri Popatlal Vishaji Gala</p>
                <p>S/o. Smt. Arunaben &amp; Shri Navinbhai Popatlalji Gala</p>
            </div>
        </div>
    </div>
}
