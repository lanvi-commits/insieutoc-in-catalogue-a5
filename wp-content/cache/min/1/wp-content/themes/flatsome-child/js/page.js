jQuery(document).ready(function($){if($(".mystickyelements-lists").length){var zaloButton=`
            <li id="mystickyelements-social-custom_two" class="mystickyelements-social-icon-li mystickyelements-social-custom_one element-desktop-on element-mobile-on">
                <span class="mystickyelements-social-icon social-custom_one social-custom" data-tab-setting="hover" data-click="0" data-mobile-behavior="disable" data-flyout="enable" style="background: rgb(0, 127, 247); border-bottom-left-radius: 10px;">
                    <a class="social-link-custom_one" href="https://zalo.me/0909229158" target="_blank" rel="noopener" title="Zalo 2">
                        <img src="wp-content/uploads/2024/12/zalo-1.png" alt="Custom channel">
                    </a>
                </span>                                    
                <span class="mystickyelements-social-text" style="background: #007ff7;">
                    <a class="social-link-custom_one" href="https://zalo.me/0909229158" target="_blank" rel="noopener" title="Zalo 2">
                        Zalo 2
                    </a>
                </span>
            </li>`;var locationButton=`
            <li id="mystickyelements-social-location" class="mystickyelements-social-icon-li mystickyelements-social-location element-desktop-on element-mobile-on">
                <span class="mystickyelements-social-icon social-location social-custom" data-tab-setting="hover" data-click="0" data-mobile-behavior="disable" data-flyout="enable" style="background: #ea4335; border-bottom-left-radius: 10px;">
                    <a class="social-link-location" href="https://maps.app.goo.gl/2J7Y1mKPipk8hq4f6" target="_blank" rel="noopener" title="Vị trí">
                        <i class="fas fa-map-marker-alt" style="color: #fff; font-size: 20px;"></i>
                    </a>
                </span>                                    
                <span class="mystickyelements-social-text" style="background: #ea4335;">
                    <a class="social-link-location" href="https://maps.app.goo.gl/2J7Y1mKPipk8hq4f6" target="_blank" rel="noopener" title="Vị trí">
                        Vị trí
                    </a>
                </span>
            </li>`;$(".mystickyelements-lists").append(zaloButton);$(".mystickyelements-lists").append(locationButton)}
if($('#image-modal').length){$('.product-link, .prototype-link').on('click',function(e){e.preventDefault();var imageUrl=$(this).data('image');var title=$(this).data('title');var pageUrl=$(this).data('url');if(imageUrl){$('#modal-image').attr('src',imageUrl);$('#modal-image').attr('alt',title);$('#modal-title').text(title);if(pageUrl){$('#modal-link').attr('href',pageUrl).show()}else{$('#modal-link').hide()}
$('#image-modal').addClass('active');$('body').css('overflow','hidden')}});$('#content img, #catalogue img').on('click',function(e){if($(this).closest('a').hasClass('product-link')||$(this).closest('a').hasClass('prototype-link')){return}
e.preventDefault();e.stopPropagation();var imageUrl=$(this).attr('src');var imageAlt=$(this).attr('alt')||'';var parentLink=$(this).closest('a');var pageUrl=parentLink.length?parentLink.attr('href'):'';if(imageUrl){var fullSizeUrl=imageUrl.replace(/-[0-9]+x[0-9]+\./,'.').replace(/-\d+w\./,'.');$('#modal-image').attr('src',fullSizeUrl);$('#modal-image').attr('alt',imageAlt);$('#modal-title').text(imageAlt||'Hình ảnh');if(pageUrl&&!pageUrl.startsWith('#')){$('#modal-link').attr('href',pageUrl).show()}else{$('#modal-link').hide()}
$('#image-modal').addClass('active');$('body').css('overflow','hidden')}});$('.image-modal-close, .image-modal-overlay').on('click',function(){$('#image-modal').removeClass('active');$('body').css('overflow','')});$(document).on('keydown',function(e){if(e.key==='Escape'&&$('#image-modal').hasClass('active')){$('#image-modal').removeClass('active');$('body').css('overflow','')}})}
function initRelatedArticlesSlider(){var $slider=$('.related-articles-slide');if(!$slider.length||typeof $.fn.slick!=='function'){return}
if($(window).width()<=768){if(!$slider.hasClass('slick-initialized')){var slideCount=$slider.children('.related-article-item').length;$slider.slick({dots:slideCount>1,arrows:!1,infinite:slideCount>1,speed:300,slidesToShow:1,slidesToScroll:1,adaptiveHeight:!0,autoplay:!1,mobileFirst:!1})}else{$slider.slick('setPosition')}}else if($slider.hasClass('slick-initialized')){$slider.slick('unslick')}}
if($('.related-articles-slide').length>0){initRelatedArticlesSlider();var relatedResizeTimer;$(window).on('resize',function(){clearTimeout(relatedResizeTimer);relatedResizeTimer=setTimeout(initRelatedArticlesSlider,250)})}})