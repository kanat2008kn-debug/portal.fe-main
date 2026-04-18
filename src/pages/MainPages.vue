<template>
    <div class="row">
        <div class="col">Новости</div>        
    </div>
    <div class='row'>
        <div
            class="col-3">
            v-for="article in articles"
            key = 'article.id'
            <div class="card">
                <a href="#" class="card" style="width: 18rem;">
                    <img src="https://smi24.kz/userdata/article/2025/article_2577913/thumb_b/image.jpeg" class="card-img-top" alt="картинка зима">
                    <div class="card-body">
                        <h5 class="card-title">Card title</h5>                       
                    </div>
                </a>
            </div>
        </div>
    </div>
</template>

<script>
    export default {
        data() {
            articles [
                {
                    id: 1,
                    title: 'NOVOST',
                    image: "https://smi24.kz/userdata/article/2025/article_2577913/thumb_b/image.jpeg"
                },
                {
                    id: 2,
                    title: 'NOVOST',
                    image: "https://smi24.kz/userdata/article/2025/article_2577913/thumb_b/image.jpeg"
                }
            ]
        }

    }
</script>

<style scoped>
    .card img {
        max-height: 200px;
    }
</style>