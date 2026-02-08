@extends('layouts.main_layout')

@section('content')
    <div class="main-container">
        <div class="sub-container-blogs">
            <div class="blogs-header-row">
                <h1>my blogs.</h1>
                <a href="/home" class="back-home-link">
                    <img src="/images/right-arrow.png" alt="Back" class="back-arrow">
                    Go back to home
                </a>
            </div>
            <div class="blog-list">
                <div class="blog-item">
                    <img class="blog-image" src="/images/thumbnail.jpg" alt="Minimalist Web Design Trends 2026">
                    <div class="blog-content">
                        <h2 class="blog-title">Minimalist Web Design Trends 2026</h2>
                        <p class="blog-synopsis">A quick look at the latest minimalist web design trends, focusing on clarity, whitespace, and user experience.</p>
                        <div class="blog-meta">
                            <span class="blog-category">Design</span> |
                            <span class="blog-date">Feb 1, 2026</span>
                        </div>
                    </div>
                </div>
                <div class="blog-item">
                    <img class="blog-image" src="/images/thumbnail2.jpg" alt="Laravel for Portfolio Sites">
                    <div class="blog-content">
                        <h2 class="blog-title">Laravel for Portfolio Sites</h2>
                        <p class="blog-synopsis">Why Laravel is a great choice for building fast, secure, and scalable personal portfolio websites.</p>
                        <div class="blog-meta">
                            <span class="blog-category">Development</span> |
                            <span class="blog-date">Jan 20, 2026</span>
                        </div>
                    </div>
                </div>
                <div class="blog-item">
                    <img class="blog-image" src="/images/thumbnail3.jpg" alt="Writing Effective Project Synopses">
                    <div class="blog-content">
                        <h2 class="blog-title">Writing Effective Project Synopses</h2>
                        <p class="blog-synopsis">Tips for summarizing your projects in a way that attracts clients and employers.</p>
                        <div class="blog-meta">
                            <span class="blog-category">Career</span> |
                            <span class="blog-date">Jan 10, 2026</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
@endsection
